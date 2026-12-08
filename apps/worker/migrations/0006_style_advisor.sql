-- "Monte seu visual": o cliente tira uma foto e a IA sugere corte, barba e roupa para uma ocasião.
-- A foto NUNCA é guardada (nem no banco nem em arquivo): é analisada em memória e descartada.
-- Desligado por padrão; o proprietário liga separadamente da IA geral.
ALTER TABLE ai_settings ADD COLUMN style_enabled INTEGER NOT NULL DEFAULT 0 CHECK (style_enabled IN (0,1));

-- ai_usage precisa aceitar a nova funcionalidade (CHECK não se altera em SQLite: recria a tabela).
CREATE TABLE ai_usage_new (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organizations(id),
  user_id TEXT NOT NULL REFERENCES users(id),
  feature TEXT NOT NULL CHECK (feature IN ('campaign_copy','service_description','insights','style_advice')),
  provider TEXT,
  status TEXT NOT NULL CHECK (status IN ('reserved','ok','error')),
  day TEXT NOT NULL,
  created_at TEXT NOT NULL
);
INSERT INTO ai_usage_new SELECT id, organization_id, user_id, feature, provider, status, day, created_at FROM ai_usage;
DROP TABLE ai_usage;
ALTER TABLE ai_usage_new RENAME TO ai_usage;
CREATE INDEX idx_ai_usage_day ON ai_usage(organization_id, day, status);
