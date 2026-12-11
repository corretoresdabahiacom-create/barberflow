-- 0010: aparência com dois escopos independentes.
--  * org_branding.theme/custom = identidade PÚBLICA da barbearia (agendamento público e site); só o proprietário altera.
--  * user_appearance = tema pessoal do painel de cada usuário; não afeta clientes nem outros usuários.
-- Recria org_branding sem o CHECK fixo da lista de temas (a validação dos ids fica na API, para novos temas não exigirem migração)
-- e com limite maior para a personalização avançada.
CREATE TABLE org_branding_new (
  organization_id TEXT PRIMARY KEY REFERENCES organizations(id),
  accent TEXT NOT NULL DEFAULT 'amber' CHECK (accent IN ('amber','blue','emerald','rose','violet','sky')),
  tagline TEXT CHECK (tagline IS NULL OR length(tagline) <= 80),
  updated_at TEXT NOT NULL,
  logo TEXT CHECK (logo IS NULL OR length(logo) <= 60000),
  theme TEXT NOT NULL DEFAULT 'premium-dark' CHECK (length(theme) BETWEEN 1 AND 40),
  custom TEXT CHECK (custom IS NULL OR length(custom) <= 1500)
);
INSERT INTO org_branding_new (organization_id, accent, tagline, updated_at, logo, theme, custom)
  SELECT organization_id, accent, tagline, updated_at, logo, theme, custom FROM org_branding;
DROP TABLE org_branding;
ALTER TABLE org_branding_new RENAME TO org_branding;

CREATE TABLE user_appearance (
  user_id TEXT PRIMARY KEY REFERENCES users(id),
  theme TEXT NOT NULL CHECK (length(theme) BETWEEN 1 AND 40),
  custom TEXT CHECK (custom IS NULL OR length(custom) <= 1500),
  updated_at TEXT NOT NULL
);
