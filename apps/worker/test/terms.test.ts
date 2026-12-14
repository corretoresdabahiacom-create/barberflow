import { beforeEach, describe, expect, it } from "vitest";
import { E, api, reset, signToken, uniq } from "./helpers";

beforeEach(reset);

describe("aceite dos Termos e da Privacidade", () => {
  it("sem login → 401", async () => {
    expect((await api("POST", "/api/me/terms", { body: { version: "2026-12-14-rascunho-2" } })).status).toBe(401);
  });

  it("registra versão e data no usuário, mostra em /me e grava na auditoria", async () => {
    const uid = uniq("termos");
    const token = await signToken({ uid });
    const before = await api<{ user: { termsVersion: string | null } }>("GET", "/api/me", { token });
    expect(before.status).toBe(200);
    expect(before.body.user.termsVersion).toBeNull();

    const r = await api("POST", "/api/me/terms", { token, body: { version: "2026-12-14-rascunho-2" } });
    expect(r.status).toBe(200);

    const me = await api<{ user: { termsVersion: string | null; termsAcceptedAt: string | null } }>("GET", "/api/me", { token });
    expect(me.body.user.termsVersion).toBe("2026-12-14-rascunho-2");
    expect(me.body.user.termsAcceptedAt).toBeTruthy();

    const row = await E.DB.prepare("SELECT id FROM users WHERE firebase_uid = ?").bind(uid).first<{ id: string }>();
    const log = await E.DB.prepare("SELECT details FROM audit_logs WHERE actor_user_id = ? AND action = 'user.terms_accepted'").bind(row!.id).first<{ details: string }>();
    expect(JSON.parse(log!.details)).toEqual({ version: "2026-12-14-rascunho-2" });
  });

  it("rejeita versão vazia, longa demais ou com caracteres estranhos", async () => {
    const token = await signToken({ uid: uniq("termos") });
    for (const version of ["", "x".repeat(41), "<script>"]) {
      expect((await api("POST", "/api/me/terms", { token, body: { version } })).status).toBe(400);
    }
    expect((await api("POST", "/api/me/terms", { token, body: { version: "v1", extra: true } })).status).toBe(400);
  });
});
