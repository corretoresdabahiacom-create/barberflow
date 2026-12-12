-- Planos comerciais (Básico, Profissional, Premium), cobrança manual com PIX, pagamentos da plataforma e suspensão por atraso.
INSERT INTO plans (id, name, price_cents, max_units, max_professionals, ai_daily_quota, allow_network, active, sort, updated_at) VALUES
  ('basico',       'Básico',       25000, 1, 5,  10, 0, 1, 1, '2026-12-12T00:00:00Z'),
  ('profissional', 'Profissional', 35000, 2, 10, 20, 0, 1, 2, '2026-12-12T00:00:00Z'),
  ('premium',      'Premium',      50000, 5, 20, 30, 0, 1, 3, '2026-12-12T00:00:00Z');
-- Planos antigos (provisórios) ficam só como histórico, fora da vitrine.
UPDATE plans SET active = 0 WHERE id IN ('free', 'pro', 'rede');
UPDATE org_subscriptions SET plan_id = CASE plan_id WHEN 'free' THEN 'basico' WHEN 'pro' THEN 'profissional' WHEN 'rede' THEN 'premium' ELSE plan_id END
 WHERE plan_id IN ('free', 'pro', 'rede');

-- Por que a conta está suspensa: 'overdue' (atraso > 2 dias, automático) ou 'manual' (pelo desenvolvedor).
ALTER TABLE organizations ADD COLUMN suspended_reason TEXT CHECK (suspended_reason IS NULL OR suspended_reason IN ('overdue','manual'));
ALTER TABLE organizations ADD COLUMN suspended_at TEXT;

-- Pagamentos recebidos pela plataforma (mensalidades). SEM chave estrangeira para organizations: o histórico financeiro
-- sobrevive à exclusão da conta (guarda o nome na hora do pagamento).
CREATE TABLE platform_payments (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL,
  organization_name TEXT NOT NULL,
  plan_id TEXT NOT NULL,
  amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
  method TEXT NOT NULL DEFAULT 'pix' CHECK (method IN ('pix','dinheiro','transferencia','outro')),
  paid_at TEXT NOT NULL,
  valid_until_after TEXT NOT NULL,
  note TEXT CHECK (note IS NULL OR length(note) <= 300),
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed','voided')),
  recorded_by_user_id TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX idx_platform_payments_paid ON platform_payments(paid_at);
CREATE INDEX idx_platform_payments_org ON platform_payments(organization_id, paid_at);

-- Configurações da plataforma (PIX do desenvolvedor, WhatsApp do suporte).
CREATE TABLE platform_settings (
  key TEXT PRIMARY KEY CHECK (key IN ('pix_key','pix_name','pix_city','pix_link','support_whatsapp')),
  value TEXT NOT NULL CHECK (length(value) <= 400),
  updated_at TEXT NOT NULL
);
INSERT INTO platform_settings (key, value, updated_at) VALUES ('support_whatsapp', '5575999660733', '2026-12-12T00:00:00Z');
