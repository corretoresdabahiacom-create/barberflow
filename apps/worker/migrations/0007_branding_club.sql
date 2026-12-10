-- 0007: personalização da barbearia (app próprio), serviço "em alta" e clube de assinaturas (cobrança manual, sem gateway pago).
CREATE TABLE org_branding (
  organization_id TEXT PRIMARY KEY REFERENCES organizations(id),
  accent TEXT NOT NULL DEFAULT 'amber' CHECK (accent IN ('amber','blue','emerald','rose','violet','sky')),
  tagline TEXT CHECK (tagline IS NULL OR length(tagline) <= 80),
  updated_at TEXT NOT NULL
);

ALTER TABLE services ADD COLUMN featured INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0,1));

CREATE TABLE club_plans (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 2 AND 80),
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  period_days INTEGER NOT NULL DEFAULT 30 CHECK (period_days BETWEEN 7 AND 366),
  benefits TEXT CHECK (benefits IS NULL OR length(benefits) <= 500),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (organization_id, id)
);

CREATE TABLE club_members (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organizations(id),
  plan_id TEXT NOT NULL,
  customer_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','paused','cancelled')),
  started_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (organization_id, id),
  FOREIGN KEY (organization_id, plan_id) REFERENCES club_plans(organization_id, id),
  FOREIGN KEY (organization_id, customer_id) REFERENCES customers(organization_id, id)
);
CREATE INDEX idx_club_members_org ON club_members(organization_id, status);
CREATE UNIQUE INDEX uq_club_member_active ON club_members(organization_id, customer_id) WHERE status <> 'cancelled';

CREATE TABLE club_charges (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organizations(id),
  member_id TEXT NOT NULL,
  amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
  due_date TEXT NOT NULL,
  paid_at TEXT,
  method TEXT CHECK (method IS NULL OR method IN ('cash','pix','debit','credit','other')),
  created_at TEXT NOT NULL,
  FOREIGN KEY (organization_id, member_id) REFERENCES club_members(organization_id, id)
);
CREATE INDEX idx_club_charges_org ON club_charges(organization_id, due_date);
