import { auditStmt } from "../lib/audit";
import { isoNow, newId } from "../lib/util";
import { pixPayload } from "./pix";

/** Regras de cobrança manual: mensalidade de 30 dias; após 2 dias de atraso a conta é suspensa. */
export const GRACE_DAYS = 2;
export const PERIOD_DAYS = 30;
const DAY = 86_400_000;

export type SettingKey = "pix_key" | "pix_name" | "pix_city" | "pix_link" | "support_whatsapp";

export async function loadSettings(db: D1Database): Promise<Partial<Record<SettingKey, string>>> {
  const { results } = await db.prepare("SELECT key, value FROM platform_settings").all<{ key: SettingKey; value: string }>();
  return Object.fromEntries(results.map((r) => [r.key, r.value]));
}

/** Dados que o dono da barbearia precisa para pagar: WhatsApp do suporte, link e "copia e cola" do PIX com o valor do plano. */
export function paymentInfo(s: Partial<Record<SettingKey, string>>, amountCents: number | null, orgId: string) {
  const whatsapp = s.support_whatsapp ?? null;
  const pix = s.pix_key && s.pix_name && s.pix_city ? pixPayload({ key: s.pix_key, name: s.pix_name, city: s.pix_city, amountCents, txid: orgId.slice(0, 12) }) : null;
  return {
    whatsapp,
    whatsappUrl: whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Quero pagar/alterar o plano do NaRégua e enviar o comprovante.")}` : null,
    pixKey: s.pix_key ?? null,
    pixCopyPaste: pix,
    pixLink: s.pix_link ?? null,
  };
}

/** Suspende as contas com mais de 2 dias de atraso. Chamada pelo agendador (a cada 15 min) e pelo painel. */
export async function suspendOverdue(db: D1Database, now: Date): Promise<number> {
  const nowIso = isoNow(now);
  const limit = isoNow(new Date(now.getTime() - GRACE_DAYS * DAY));
  const { results } = await db
    .prepare(
      `SELECT s.organization_id AS organization_id FROM org_subscriptions s
         JOIN organizations o ON o.id = s.organization_id
        WHERE o.status = 'active' AND s.status = 'active' AND s.valid_until IS NOT NULL AND s.valid_until < ?`,
    )
    .bind(limit)
    .all<{ organization_id: string }>();
  for (const r of results) {
    await db.batch([
      db.prepare("UPDATE organizations SET status = 'suspended', suspended_reason = 'overdue', suspended_at = ?, updated_at = ? WHERE id = ? AND status = 'active'").bind(nowIso, nowIso, r.organization_id),
      auditStmt(db, { orgId: r.organization_id, actorUserId: null, action: "org.suspended_overdue", entity: "organization", entityId: r.organization_id, now: nowIso }),
    ]);
  }
  return results.length;
}

/** Novo vencimento: 30 dias a partir do maior entre o vencimento atual e hoje (pagar adiantado não perde dias). */
export function nextValidUntil(current: string | null, now: Date): string {
  const base = Math.max(now.getTime(), current ? Date.parse(current) || 0 : 0);
  return isoNow(new Date(base + PERIOD_DAYS * DAY));
}

export interface PaymentInput {
  orgId: string;
  planId: string;
  amountCents: number;
  method: "pix" | "dinheiro" | "transferencia" | "outro";
  paidAt: string;
  note: string | null;
  actorUserId: string;
}

/** Registra o pagamento, estende o vencimento, ativa a assinatura e reativa a conta se estava suspensa por atraso. */
export async function registerPayment(db: D1Database, now: Date, p: PaymentInput): Promise<{ id: string; validUntil: string }> {
  const nowIso = isoNow(now);
  const org = await db.prepare("SELECT name FROM organizations WHERE id = ?").bind(p.orgId).first<{ name: string }>(); // tenant-ok: organizations é a própria linha-alvo da administração da plataforma
  const cur = await db.prepare("SELECT valid_until FROM org_subscriptions WHERE organization_id = ?").bind(p.orgId).first<{ valid_until: string | null }>();
  const validUntil = nextValidUntil(cur?.valid_until ?? null, now);
  const id = newId();
  await db.batch([
    db.prepare(
      `INSERT INTO platform_payments (id, organization_id, organization_name, plan_id, amount_cents, method, paid_at, valid_until_after, note, status, recorded_by_user_id, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?)`,
    ).bind(id, p.orgId, org?.name ?? "?", p.planId, p.amountCents, p.method, p.paidAt, validUntil, p.note, p.actorUserId, nowIso),
    db.prepare(
      `INSERT INTO org_subscriptions (organization_id, plan_id, status, valid_until, note, updated_by_user_id, updated_at) VALUES (?, ?, 'active', ?, ?, ?, ?)
       ON CONFLICT(organization_id) DO UPDATE SET plan_id = excluded.plan_id, status = 'active', valid_until = excluded.valid_until, updated_by_user_id = excluded.updated_by_user_id, updated_at = excluded.updated_at`,
    ).bind(p.orgId, p.planId, validUntil, p.note, p.actorUserId, nowIso),
    db.prepare("UPDATE organizations SET status = 'active', suspended_reason = NULL, suspended_at = NULL, updated_at = ? WHERE id = ? AND status = 'suspended' AND suspended_reason = 'overdue'").bind(nowIso, p.orgId),
    auditStmt(db, { orgId: p.orgId, actorUserId: p.actorUserId, action: "subscription.payment", entity: "subscription", entityId: id, details: { planId: p.planId, amountCents: p.amountCents, validUntil }, now: nowIso }),
  ]);
  return { id, validUntil };
}
