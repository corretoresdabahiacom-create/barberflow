-- Provedores de IA por organização: o dono cadastra quantos quiser; a ordem define o fallback.
-- A chave NUNCA é guardada em texto: `api_key_enc` é AES-GCM (segredo AI_KEY_SECRET do Worker, AAD = org+id).
CREATE TABLE ai_providers (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organizations(id),
  kind TEXT NOT NULL CHECK (kind IN ('gemini','groq','openrouter','xai','openai_compatible')),
  label TEXT NOT NULL CHECK (length(label) BETWEEN 2 AND 40),
  model TEXT NOT NULL CHECK (length(model) BETWEEN 2 AND 100),
  base_url TEXT CHECK (base_url IS NULL OR (length(base_url) <= 200 AND base_url LIKE 'https://%')),
  api_key_enc TEXT NOT NULL,
  key_hint TEXT NOT NULL DEFAULT '', -- só os 4 últimos caracteres, para a pessoa reconhecer a chave
  position INTEGER NOT NULL DEFAULT 0,
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0,1)),
  last_status TEXT,        -- 'ok' | código curto do erro (ex.: http_401); nunca texto do provedor
  last_used_at TEXT,
  created_by_user_id TEXT REFERENCES users(id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (organization_id, id),
  CHECK (kind = 'openai_compatible' OR base_url IS NULL),
  CHECK (kind <> 'openai_compatible' OR base_url IS NOT NULL)
);
CREATE INDEX idx_ai_providers_org ON ai_providers(organization_id, position);
