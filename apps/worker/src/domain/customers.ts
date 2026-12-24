import { normalizeEmail, normalizePhone } from "@naregua/shared";
import { HttpError } from "../lib/http";
import { newId } from "../lib/util";

export interface ContactInput {
  name: string;
  phone?: string | null;
  email?: string | null;
}

const firstName = (n: string) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().split(/\s+/)[0] ?? "";

/**
 * Localiza cliente da organização pelo telefone normalizado ou cria um novo.
 * Nunca sobrescreve dados de um cliente existente: quem agenda sem login não altera cadastro de terceiros.
 *
 * Telefone digitado não prova identidade. Um cadastro com conta ou e-mail dá acesso (portal, chat) a quem entra com aquele e-mail;
 * se bastasse o telefone, alguém poderia se cadastrar antes com o número de outra pessoa e passar a ver os horários dela.
 * Por isso, nesses cadastros exige-se também o mesmo e-mail (público) ou o mesmo primeiro nome (equipe, que conhece o cliente).
 */
export async function findOrCreateCustomer(
  db: D1Database,
  orgId: string,
  c: ContactInput,
  now: string,
  by: "public" | "staff",
): Promise<{ id: string; created: boolean; sameEmail: boolean }> {
  const phoneNorm = normalizePhone(c.phone);
  const emailNorm = normalizeEmail(c.email);
  if (!phoneNorm) throw new HttpError(400, "validation_error", "Telefone inválido (informe DDD + número)");

  const { results } = await db
    .prepare(
      `SELECT c.id, c.name, c.email_norm,
              EXISTS (SELECT 1 FROM customer_accounts ca WHERE ca.organization_id = c.organization_id AND ca.customer_id = c.id) AS linked
         FROM customers c
        WHERE c.organization_id = ? AND c.phone_norm = ? AND c.status = 'active'
        ORDER BY c.created_at LIMIT 50`,
    )
    .bind(orgId, phoneNorm)
    .all<{ id: string; name: string; email_norm: string | null; linked: number }>();
  const open = (r: (typeof results)[number]) => !r.linked && !r.email_norm; // ninguém entra na conta deste cadastro
  const named = (r: (typeof results)[number]) => by === "staff" && firstName(r.name) === firstName(c.name);
  const existing =
    (emailNorm ? results.find((r) => r.email_norm === emailNorm) : undefined) ??
    results.find((r) => open(r) && named(r)) ??
    results.find(named) ??
    results.find(open);
  if (existing) return { id: existing.id, created: false, sameEmail: !!emailNorm && existing.email_norm === emailNorm };

  const id = newId();
  await db
    .prepare(
      `INSERT INTO customers (id, organization_id, name, phone, phone_norm, email, email_norm, status, no_show_count, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'active', 0, ?, ?)`,
    )
    .bind(id, orgId, c.name.trim(), c.phone ?? null, phoneNorm, c.email?.trim() ?? null, emailNorm, now, now)
    .run();
  return { id, created: true, sameEmail: !!emailNorm };
}

export function consentStmts(
  db: D1Database,
  orgId: string,
  customerId: string,
  channels: { email: boolean; whatsapp: boolean },
  granted: boolean,
  source: string,
  now: string,
  purpose: "marketing" | "service_notifications" = "marketing",
): D1PreparedStatement[] {
  const rows: D1PreparedStatement[] = [];
  const add = (channel: string) =>
    rows.push(
      db
        .prepare(
          `INSERT INTO customer_consents (id, organization_id, customer_id, purpose, channel, granted, source, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(newId(), orgId, customerId, purpose, channel, granted ? 1 : 0, source, now),
    );
  if (channels.email) add("email");
  if (channels.whatsapp) add("whatsapp");
  return rows;
}
