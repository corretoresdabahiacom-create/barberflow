import { beforeEach, describe, expect, it } from "vitest";
import {
  E, adminBook, api, app, bookedCustomer, clock, createShop, currentTotp, enableMfa, platformToken, reset, sessionFor, signToken, tue, uniq,
} from "./helpers";
import { HTML_CSP } from "../src/app";
import { totpAt, verifyTotp, base32Encode } from "../src/lib/totp";
import headersFile from "../../web/public/_headers?raw";
import isolationDoc from "../../../docs/ISOLATION.md?raw";
import cardImageSrc from "../../web/src/lib/cardImage.ts?raw";

beforeEach(reset);

const raw = (path: string, init: RequestInit = {}) => app.fetch(new Request(`https://naregua.test${path}`, init), E);
const userIdOf = async (uid: string) => (await E.DB.prepare("SELECT id FROM users WHERE firebase_uid = ?").bind(uid).first<{ id: string }>())!.id;
const DAY = 24 * 3600_000;

describe("sessão em cookie (HttpOnly, Secure, SameSite)", () => {
  it("login troca o ID token por cookie protegido; banco guarda só o hash; /me funciona pelo cookie", async () => {
    const uid = uniq("s-");
    const id = await signToken({ uid });
    // sem origem do app: recusado (login CSRF)
    expect((await raw("/api/auth/session", { method: "POST", headers: { authorization: `Bearer ${id}` } })).status).toBe(403);
    const res = await raw("/api/auth/session", { method: "POST", headers: { authorization: `Bearer ${id}`, origin: "https://naregua.test" } });
    expect(res.status).toBe(200);
    const set = res.headers.get("set-cookie")!;
    expect(set).toMatch(/^__Host-nr_sid=[A-Za-z0-9_-]{40,}; Path=\/; Max-Age=\d+; HttpOnly; Secure; SameSite=Strict$/);
    const value = /__Host-nr_sid=([^;]+)/.exec(set)![1]!;
    const stored = await E.DB.prepare("SELECT token_hash FROM auth_sessions WHERE user_id = ?").bind(await userIdOf(uid)).first<{ token_hash: string }>();
    expect(stored!.token_hash).not.toContain(value);
    expect(stored!.token_hash).toMatch(/^[0-9a-f]{64}$/);
    const me = await api("GET", "/api/me", { token: `cookie:${value}` });
    expect(me.status).toBe(200);
    expect(me.body.user.email).toBe(`${uid}@teste.local`);
    // cookie inventado
    expect((await api("GET", "/api/me", { token: "cookie:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" })).status).toBe(401);
  });

  it("CSRF: escrita por cookie exige a origem do próprio app", async () => {
    const s = await sessionFor(await signToken({ uid: uniq("c-") }));
    const cookie = s.token.slice(7);
    const put = (origin?: string) => raw("/api/me/appearance", { method: "PUT", headers: { cookie: `__Host-nr_sid=${cookie}`, "content-type": "application/json", ...(origin ? { origin } : {}) }, body: JSON.stringify({ theme: "nimbo" }) });
    expect((await put()).status).toBe(403);
    expect((await put("https://site-malicioso.example")).status).toBe(403);
    expect((await put("https://naregua.test")).status).toBe(200);
    expect((await put("https://app.test")).status).toBe(200); // origem da lista ALLOWED_ORIGINS
    // leitura não precisa de origem
    expect((await raw("/api/me", { headers: { cookie: `__Host-nr_sid=${cookie}` } })).status).toBe(200);
  });

  it("expira por inatividade (3 dias) e pelo prazo máximo (14 dias), mesmo em uso", async () => {
    const s = await sessionFor(await signToken({ uid: uniq("e-") }));
    clock.ms += 2 * DAY;
    expect((await api("GET", "/api/me", { token: s.token })).status).toBe(200);
    clock.ms += 3 * DAY + 60_000;
    expect((await api("GET", "/api/me", { token: s.token })).body.error.code).toBe("session_expired");

    const s2 = await sessionFor(await signToken({ uid: uniq("e2-") }));
    for (let d = 0; d < 13; d++) { clock.ms += DAY; expect((await api("GET", "/api/me", { token: s2.token })).status).toBe(200); }
    clock.ms += DAY + 60_000;
    expect((await api("GET", "/api/me", { token: s2.token })).status).toBe(401);
  });

  it("sair encerra a sessão no servidor e apaga o cookie", async () => {
    const s = await sessionFor(await signToken({ uid: uniq("o-") }));
    const out = await raw("/api/auth/session", { method: "DELETE", headers: { cookie: `__Host-nr_sid=${s.token.slice(7)}`, origin: "https://naregua.test" } });
    expect(out.status).toBe(200);
    expect(out.headers.get("set-cookie")).toContain("Max-Age=0");
    expect((await api("GET", "/api/me", { token: s.token })).status).toBe(401);
  });

  it("lista aparelhos, encerra um aparelho e 'sair de todos'; avisa acesso em aparelho novo", async () => {
    const uid = uniq("d-");
    const a = await sessionFor(await signToken({ uid }), { ua: "Mozilla/5.0 (Linux; Android 14) Chrome/130.0" });
    const b = await sessionFor(await signToken({ uid }), { ua: "Mozilla/5.0 (Macintosh; Mac OS X 14_0) Version/17.0 Safari/605.1.15" });
    const sec = await api("GET", "/api/me/security", { token: a.token });
    expect(sec.body.sessions.map((x: any) => x.device).sort()).toEqual(["Chrome no Android", "Safari no Mac"]);
    expect(sec.body.sessions.filter((x: any) => x.current)).toHaveLength(1);
    // primeiro acesso não avisa; o segundo aparelho, sim
    const notes = (await api("GET", "/api/me/notifications", { token: a.token })).body.notifications;
    expect(notes.filter((n: any) => n.title === "Novo acesso à sua conta")).toHaveLength(1);
    expect(notes[0].body).toContain("Safari no Mac");
    // encerra o outro aparelho
    const other = sec.body.sessions.find((x: any) => !x.current);
    expect((await api("DELETE", `/api/me/sessions/${other.id}`, { token: a.token })).status).toBe(200);
    expect((await api("GET", "/api/me", { token: b.token })).status).toBe(401);
    // não encerra sessão de outra pessoa
    const stranger = await sessionFor(await signToken({ uid: uniq("x-") }));
    expect((await api("DELETE", `/api/me/sessions/${other.id}`, { token: stranger.token })).status).toBe(404);
    // sair de todos
    expect((await api("POST", "/api/me/sessions/revoke", { token: a.token })).status).toBe(200);
    expect((await api("GET", "/api/me", { token: a.token })).status).toBe(401);
  });
});

describe("verificação em duas etapas (TOTP)", () => {
  it("TOTP confere com o vetor do RFC 6238 (SHA-1)", async () => {
    const secret = base32Encode(new TextEncoder().encode("12345678901234567890"));
    expect(await totpAt(secret, Math.floor(59 / 30))).toBe("287082");
    expect(await totpAt(secret, Math.floor(1111111109 / 30))).toBe("081804");
    expect(await verifyTotp(secret, "081804", 1111111109_000, 0)).toBe(Math.floor(1111111109 / 30));
    expect(await verifyTotp(secret, "081804", 1111111109_000, Math.floor(1111111109 / 30))).toBeNull(); // já usado
  });

  it("ativa, exige o código em todo login novo, bloqueia token sem 2FA, recupera e desativa", async () => {
    const uid = uniq("m-");
    const s = await sessionFor(await signToken({ uid }));
    const codes = await enableMfa(s.token);
    expect(codes).toHaveLength(10);
    expect(codes[0]).toMatch(/^[A-Z0-9]{5}-[A-Z0-9]{5}$/);
    const me = await userIdOf(uid);
    // segredo guardado cifrado e códigos só como hash
    const row = await E.DB.prepare("SELECT secret_sealed FROM user_mfa WHERE user_id = ?").bind(me).first<{ secret_sealed: string }>();
    expect(row!.secret_sealed).toMatch(/^v1\./);
    expect(JSON.stringify(await E.DB.prepare("SELECT * FROM mfa_recovery_codes WHERE user_id = ?").bind(me).all())).not.toContain(codes[0]!.replace("-", ""));
    // a sessão em que ativou continua; o token sozinho (sem segundo fator) não entra mais
    expect((await api("GET", "/api/me", { token: s.token })).status).toBe(200);
    expect((await api("GET", "/api/me", { token: await signToken({ uid }) })).body.error.code).toBe("mfa_session_required");

    // login novo: fica pendente até o código
    const s2 = await sessionFor(await signToken({ uid }));
    expect(s2.mfaRequired).toBe(true);
    expect((await api("GET", "/api/me", { token: s2.token })).body.error.code).toBe("mfa_required");
    expect((await api("POST", "/api/auth/mfa", { token: s2.token, body: { code: "000000" } })).status).toBe(400);
    clock.ms += 30_000; // próximo passo (o código do passo anterior já foi usado na ativação)
    const code = await currentTotp(me);
    expect((await api("POST", "/api/auth/mfa", { token: s2.token, body: { code } })).status).toBe(200);
    expect((await api("GET", "/api/me", { token: s2.token })).status).toBe(200);
    // o mesmo código não serve duas vezes
    const s3 = await sessionFor(await signToken({ uid }));
    expect((await api("POST", "/api/auth/mfa", { token: s3.token, body: { code } })).status).toBe(400);
    // código de recuperação: vale uma vez
    expect((await api("POST", "/api/auth/mfa", { token: s3.token, body: { code: codes[0] } })).status).toBe(200);
    const s4 = await sessionFor(await signToken({ uid }));
    expect((await api("POST", "/api/auth/mfa", { token: s4.token, body: { code: codes[0] } })).status).toBe(400);
    expect((await api("GET", "/api/me/notifications", { token: s3.token })).body.notifications.some((n: any) => n.title === "Código de recuperação usado")).toBe(true);
    // desativar exige um código válido
    expect((await api("POST", "/api/me/mfa/disable", { token: s3.token, body: { code: "123456" } })).status).toBe(400);
    expect((await api("POST", "/api/me/mfa/disable", { token: s3.token, body: { code: codes[1] } })).status).toBe(200);
    expect((await api("GET", "/api/me", { token: await signToken({ uid }) })).status).toBe(200);
  });

  it("5 códigos errados bloqueiam por 15 minutos e avisam o titular", async () => {
    const uid = uniq("l-");
    await enableMfa((await sessionFor(await signToken({ uid }))).token);
    const s = await sessionFor(await signToken({ uid }));
    for (let i = 0; i < 4; i++) expect((await api("POST", "/api/auth/mfa", { token: s.token, body: { code: "111111" } })).status).toBe(400);
    expect((await api("POST", "/api/auth/mfa", { token: s.token, body: { code: "111111" } })).status).toBe(400);
    clock.ms += 30_000;
    const good = await currentTotp(await userIdOf(uid));
    expect((await api("POST", "/api/auth/mfa", { token: s.token, body: { code: good } })).status).toBe(429);
    expect(await E.DB.prepare("SELECT 1 AS x FROM notifications WHERE user_id = ? AND title LIKE 'Códigos errados%'").bind(await userIdOf(uid)).first()).toBeTruthy();
  });

  it("painel da plataforma exige 2FA ativa e provada nesta sessão", async () => {
    const id = await signToken({ uid: "plat-admin", email: "dona@plataforma.test", verified: true });
    expect((await api("GET", "/api/platform/dashboard", { token: id })).body.error.code).toBe("mfa_enrollment_required");
    const t = await platformToken();
    expect((await api("GET", "/api/platform/dashboard", { token: t })).status).toBe(200);
    // quem não é administrador continua recebendo 404 (não revela a área)
    const s = await sessionFor(await signToken({ uid: uniq("n-") }));
    expect((await api("GET", "/api/platform/dashboard", { token: s.token })).status).toBe(404);
  });
});

describe("LGPD: titular controla os próprios dados", () => {
  it("baixar meus dados traz só os dados do titular e fica registrado", async () => {
    const S = await createShop("exp");
    const c = await bookedCustomer(S);
    const other = await bookedCustomer(S, { hour: 11, phone: "71911112222", name: "Outra Pessoa" });
    const r = await api("GET", "/api/me/export", { token: c.token });
    expect(r.status).toBe(200);
    expect(r.body.account.email).toBe(c.email);
    expect(r.body.customerRecords).toHaveLength(1);
    expect(r.body.appointments).toHaveLength(1);
    expect(JSON.stringify(r.body)).not.toContain(other.email);
    expect(JSON.stringify(r.body)).not.toContain("Outra Pessoa");
    expect(await E.DB.prepare("SELECT 1 AS x FROM audit_logs WHERE action = 'user.exported' AND actor_user_id = (SELECT id FROM users WHERE firebase_uid = ?)").bind(c.uid).first()).toBeTruthy();
  });

  it("excluir conta exige login recente; cliente: anonimiza o cadastro na barbearia e libera o login", async () => {
    const S = await createShop("delc");
    const c = await bookedCustomer(S);
    const body = { confirm: "EXCLUIR", customerData: true };
    expect((await api("DELETE", "/api/me/account", { token: c.token, body })).body.error.code).toBe("reauth_required");
    const old = await signToken({ uid: c.uid, email: c.email, authTime: Math.floor(clock.ms / 1000) - 3600 });
    expect((await api("DELETE", "/api/me/account", { token: c.token, body, headers: { "x-reauth-token": old } })).body.error.code).toBe("reauth_required");
    const stranger = await signToken({ uid: uniq("z-") });
    expect((await api("DELETE", "/api/me/account", { token: c.token, body, headers: { "x-reauth-token": stranger } })).body.error.code).toBe("reauth_required");
    expect((await api("DELETE", "/api/me/account", { token: c.token, body: { confirm: "sim" }, headers: { "x-reauth-token": c.token } })).status).toBe(400);
    const ok = await api("DELETE", "/api/me/account", { token: c.token, body, headers: { "x-reauth-token": await signToken({ uid: c.uid, email: c.email }) } });
    expect(ok.status).toBe(200);
    const cu = await E.DB.prepare("SELECT name, phone, email, status FROM customers WHERE organization_id = ? AND id = ?").bind(S.orgId, c.customerId).first();
    expect(cu).toEqual({ name: "Cliente anonimizado", phone: null, email: null, status: "anonymized" });
    // a agenda da barbearia continua (sem identificar a pessoa)
    expect(await E.DB.prepare("SELECT 1 AS x FROM appointments WHERE id = ?").bind(c.apptId).first()).toBeTruthy();
    const u = await E.DB.prepare("SELECT email, display_name, deleted_at, firebase_uid FROM users WHERE email IS NULL AND firebase_uid LIKE 'deleted:%' AND deleted_at IS NOT NULL ORDER BY updated_at DESC LIMIT 1").first<any>();
    expect(u).toBeTruthy();
    // o mesmo login, se entrar de novo, começa uma conta vazia
    const again = await api("GET", "/api/me", { token: await signToken({ uid: c.uid, email: c.email }) });
    expect(again.status).toBe(200);
    expect(again.body.memberships).toEqual([]);
  });

  it("dono: sem confirmação não apaga a barbearia; com confirmação apaga tudo, inclusive histórico append-only", async () => {
    const S = await createShop("delo");
    await adminBook(S, tue(10), { customer: { name: "Cliente Histórico", phone: "71933334444" } }); // gera appointment_history (append-only)
    const reauth = { "x-reauth-token": await signToken({ uid: S.ownerUid }) };
    const r1 = await api("DELETE", "/api/me/account", { token: S.ownerToken, body: { confirm: "EXCLUIR" }, headers: reauth });
    expect(r1.status).toBe(409);
    expect(r1.body.error.code).toBe("owns_organizations");
    const r2 = await api("DELETE", "/api/me/account", { token: S.ownerToken, body: { confirm: "EXCLUIR", ownedOrganizations: true }, headers: reauth });
    expect(r2.status).toBe(200);
    expect(r2.body.deletedOrganizations).toBe(1);
    for (const t of ["organizations", "customers", "appointments", "appointment_history", "units"]) {
      const col = t === "organizations" ? "id" : "organization_id";
      expect(await E.DB.prepare(`SELECT 1 AS x FROM ${t} WHERE ${col} = ?`).bind(S.orgId).first(), t).toBeNull();
    }
    expect(await E.DB.prepare("SELECT 1 AS x FROM audit_logs WHERE organization_id = ? AND action = 'org.deleted_by_owner'").bind(S.orgId).first()).toBeTruthy();
    // a trava append-only continua valendo fora da exclusão
    const B = await createShop("delo-b");
    await adminBook(B, tue(10), { customer: { name: "Outra", phone: "71933335555" } });
    await expect(E.DB.prepare("DELETE FROM appointment_history WHERE organization_id = ?").bind(B.orgId).run()).rejects.toThrow(/append_only/);
  });

  it("dono exclui a barbearia pelo painel: só dono, nome exato e senha recente", async () => {
    const S = await createShop("delp");
    const barberUid = uniq("bb-");
    const inv = await api("POST", `/api/orgs/${S.orgId}/members`, { token: S.ownerToken, body: { email: `${barberUid}@teste.local`, role: "barber", unitId: S.unitId } });
    expect([200, 201]).toContain(inv.status);
    const barber = await signToken({ uid: barberUid });
    await api("GET", "/api/me", { token: barber });
    const reauth = { "x-reauth-token": await signToken({ uid: S.ownerUid }) };
    expect((await api("DELETE", `/api/orgs/${S.orgId}`, { token: barber, body: { confirmName: "Barbearia delp" }, headers: { "x-reauth-token": barber } })).status).toBe(403);
    expect((await api("DELETE", `/api/orgs/${S.orgId}`, { token: S.ownerToken, body: { confirmName: "errado" }, headers: reauth })).status).toBe(400);
    expect((await api("DELETE", `/api/orgs/${S.orgId}`, { token: S.ownerToken, body: { confirmName: "Barbearia delp" } })).status).toBe(401);
    expect((await api("DELETE", `/api/orgs/${S.orgId}`, { token: S.ownerToken, body: { confirmName: "Barbearia delp" }, headers: reauth })).status).toBe(200);
    expect((await api("GET", `/api/public/units/${S.slug}`)).status).toBe(404);
  });

  it("pedido do titular: protocolo, prazo de 15 dias, visível à plataforma, resposta avisa o titular", async () => {
    const s = await sessionFor(await signToken({ uid: uniq("p-") }));
    const r = await api("POST", "/api/me/privacy-requests", { token: s.token, body: { kind: "access", message: "Quero saber quais dados vocês têm." } });
    expect(r.status).toBe(201);
    expect(r.body.protocol).toMatch(/^LGPD-\d{8}-[A-Z0-9]{6}$/);
    expect(Date.parse(r.body.dueAt) - clock.ms).toBe(15 * DAY);
    const other = await sessionFor(await signToken({ uid: uniq("q-") }));
    expect((await api("GET", "/api/me/privacy-requests", { token: other.token })).body.requests).toHaveLength(0);
    const t = await platformToken();
    const list = (await api("GET", "/api/platform/privacy-requests", { token: t })).body.requests;
    const mine = list.find((x: any) => x.protocol === r.body.protocol);
    expect(mine.kind).toBe("access");
    expect((await api("PATCH", `/api/platform/privacy-requests/${mine.id}`, { token: t, body: { status: "done", response: "Enviamos a cópia por e-mail." } })).status).toBe(200);
    const mineNow = (await api("GET", "/api/me/privacy-requests", { token: s.token })).body.requests[0];
    expect(mineNow).toMatchObject({ status: "done", response: "Enviamos a cópia por e-mail." });
    expect((await api("GET", "/api/me/notifications", { token: s.token })).body.notifications.some((n: any) => n.title.includes("concluído"))).toBe(true);
    expect((await api("POST", "/api/me/privacy-requests", { token: s.token, body: { kind: "inventado" } })).status).toBe(400);
  });

  it("cliente revoga o consentimento de marketing da barbearia pelo app", async () => {
    const S = await createShop("cons");
    const c = await bookedCustomer(S);
    expect((await api("POST", "/api/me/consents/marketing", { token: c.token, body: { organizationId: S.orgId, granted: false } })).status).toBe(200);
    const last = await E.DB.prepare("SELECT granted, source FROM customer_consents WHERE organization_id = ? AND customer_id = ? AND purpose = 'marketing' ORDER BY created_at DESC, rowid DESC LIMIT 1").bind(S.orgId, c.customerId).first();
    expect(last).toEqual({ granted: 0, source: "portal" });
    const B = await createShop("cons-b");
    expect((await api("POST", "/api/me/consents/marketing", { token: c.token, body: { organizationId: B.orgId, granted: false } })).status).toBe(404);
  });
});

describe("incidentes de segurança", () => {
  it("registra, não pode ser apagado e avisa as equipes afetadas só com confirmação", async () => {
    const t = await platformToken();
    const A = await createShop("inc-a");
    const B = await createShop("inc-b");
    const body = { title: "Acesso indevido (simulado)", severity: "high", detectedAt: "2026-11-06T14:00:00Z", description: "Teste de procedimento.", affectedOrgIds: [A.orgId] };
    const r = await api("POST", "/api/platform/incidents", { token: t, body });
    expect(r.status).toBe(201);
    await expect(E.DB.prepare("DELETE FROM security_incidents WHERE id = ?").bind(r.body.id).run()).rejects.toThrow(/append-only/);
    expect((await api("POST", `/api/platform/incidents/${r.body.id}/notify`, { token: t, body: { confirm: false, message: "x".repeat(30) } })).status).toBe(400);
    const n = await api("POST", `/api/platform/incidents/${r.body.id}/notify`, { token: t, body: { confirm: true, message: "Identificamos um incidente que pode ter afetado dados da sua barbearia. Veja as medidas." } });
    expect(n.status).toBe(200);
    expect(n.body.recipients).toBe(1);
    expect((await api("GET", "/api/me/notifications", { token: A.ownerToken })).body.notifications.some((x: any) => x.title === "Aviso de segurança")).toBe(true);
    expect((await api("GET", "/api/me/notifications", { token: B.ownerToken })).body.notifications.some((x: any) => x.title === "Aviso de segurança")).toBe(false);
    const inc = (await api("GET", "/api/platform/incidents", { token: t })).body.incidents.find((x: any) => x.id === r.body.id);
    expect(inc.holders_notified_at).toBeTruthy();
    // quem não é administrador não vê
    expect((await api("GET", "/api/platform/incidents", { token: A.ownerToken })).status).toBe(404);
  });
});

describe("cabeçalhos e configuração", () => {
  it("HSTS e Permissions-Policy na API; CSP nas páginas montadas pelo Worker", async () => {
    const h = await raw("/api/health");
    expect(h.headers.get("strict-transport-security")).toContain("max-age=31536000");
    expect(h.headers.get("x-frame-options")).toBe("DENY");
    expect(h.headers.get("permissions-policy")).toContain("geolocation=()");
  });

  it("a CSP do Worker é a mesma do _headers dos arquivos estáticos", () => {
    const line = headersFile.split("\n").find((l) => l.includes("Content-Security-Policy:"))!;
    expect(line.split("Content-Security-Policy:")[1]!.trim()).toBe(HTML_CSP);
  });

  it("a CSP não libera blob:/inline em imagem e script; a imagem e a impressão do cartão não dependem disso", () => {
    const img = HTML_CSP.split(";").map((d) => d.trim()).find((d) => d.startsWith("img-src"))!;
    const script = HTML_CSP.split(";").map((d) => d.trim()).find((d) => d.startsWith("script-src"))!;
    expect(img).not.toContain("blob:");
    expect(script).not.toContain("unsafe-inline");
    // svgToPng carrega a imagem por data: URL (blob: seria bloqueado pela CSP e quebrava "Compartilhar cartão")
    const toPng = cardImageSrc.slice(cardImageSrc.indexOf("export async function svgToPng"));
    expect(toPng.slice(0, toPng.indexOf("\n}\n"))).not.toContain("createObjectURL");
    // a janela de impressão não pode ter <script> (a CSP herdada bloquearia); quem imprime é o app
    const print = cardImageSrc.slice(cardImageSrc.indexOf("export async function printCard"), cardImageSrc.indexOf("export async function svgToPng"));
    expect(print).not.toContain("<script");
    expect(print).toContain("w.print()");
  });

  it("toda tabela do banco tem regra de acesso declarada (equivalente ao RLS no D1)", async () => {
    const doc = isolationDoc;
    const { results } = await E.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name NOT LIKE 'd1_%'").all<{ name: string }>();
    const rows = doc.split("\n").filter((l) => l.startsWith("| `"));
    const missing = results.map((r) => r.name).filter((t) => !rows.some((l) => l.split("|")[1]!.includes("`" + t + "`")));
    expect(missing, `tabelas sem regra em docs/ISOLATION.md: ${missing.join(", ")}`).toEqual([]);
  });
});
