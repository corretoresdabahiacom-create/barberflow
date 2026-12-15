-- Segurança e LGPD (ADR-040): sessões em cookie, 2FA (TOTP), pedidos do titular e registro de incidentes.

-- Sessão do app: o navegador guarda só um cookie HttpOnly com um valor aleatório; aqui fica apenas o hash SHA-256 dele.
CREATE TABLE auth_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  device_label TEXT CHECK (device_label IS NULL OR length(device_label) <= 80),
  created_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  -- 1 = login feito, falta o código do autenticador (2FA); a sessão ainda não dá acesso
  mfa_pending INTEGER NOT NULL DEFAULT 0 CHECK (mfa_pending IN (0,1)),
  mfa_verified_at TEXT,
  revoked_at TEXT
);
CREATE INDEX idx_auth_sessions_user ON auth_sessions(user_id, revoked_at);

-- 2FA por aplicativo autenticador. O segredo fica cifrado (AES-GCM, segredo do Worker); nunca volta pela API depois do cadastro.
CREATE TABLE user_mfa (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  secret_sealed TEXT NOT NULL,
  enabled_at TEXT,
  last_step INTEGER NOT NULL DEFAULT 0,
  failed_count INTEGER NOT NULL DEFAULT 0,
  locked_until TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
-- Códigos de recuperação: só o hash; cada um vale uma vez.
CREATE TABLE mfa_recovery_codes (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code_hash TEXT NOT NULL,
  used_at TEXT,
  PRIMARY KEY (user_id, code_hash)
);

-- Pedidos do titular (LGPD art. 18): protocolo, prazo e histórico.
CREATE TABLE privacy_requests (
  id TEXT PRIMARY KEY,
  protocol TEXT NOT NULL UNIQUE,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  contact_email TEXT CHECK (contact_email IS NULL OR length(contact_email) <= 254),
  kind TEXT NOT NULL CHECK (kind IN ('access','correction','deletion','portability','sharing_info','revoke_consent','other')),
  message TEXT CHECK (message IS NULL OR length(message) <= 2000),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','in_progress','done','rejected')),
  response TEXT CHECK (response IS NULL OR length(response) <= 2000),
  due_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX idx_privacy_requests_user ON privacy_requests(user_id, created_at);
CREATE INDEX idx_privacy_requests_status ON privacy_requests(status, due_at);

-- Registro de incidentes de segurança (Resolução CD/ANPD nº 15/2024: guardar por no mínimo 5 anos). Não pode ser apagado.
CREATE TABLE security_incidents (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 3 AND 160),
  severity TEXT NOT NULL CHECK (severity IN ('low','medium','high','critical')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','contained','closed')),
  detected_at TEXT NOT NULL,
  description TEXT NOT NULL CHECK (length(description) <= 4000),
  data_categories TEXT CHECK (data_categories IS NULL OR length(data_categories) <= 1000),
  affected_org_ids TEXT,
  measures TEXT CHECK (measures IS NULL OR length(measures) <= 4000),
  anpd_notified_at TEXT,
  holders_notified_at TEXT,
  created_by TEXT REFERENCES users(id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TRIGGER security_incidents_no_delete BEFORE DELETE ON security_incidents
BEGIN SELECT RAISE(ABORT, 'security_incidents is append-only'); END;

-- Exclusão da conta pelo próprio titular.
ALTER TABLE users ADD COLUMN deleted_at TEXT;

-- Exclusão definitiva de uma barbearia (pelo dono ou pela plataforma): as tabelas append-only continuam protegidas contra
-- DELETE avulso; só aceitam apagar as linhas de uma organização marcada em org_purges, na mesma transação da exclusão.
-- (Antes disso, excluir uma barbearia com histórico de agendamentos falhava no gatilho append_only.)
CREATE TABLE org_purges (organization_id TEXT PRIMARY KEY, started_at TEXT NOT NULL);
DROP TRIGGER consents_no_delete;
CREATE TRIGGER consents_no_delete BEFORE DELETE ON customer_consents WHEN NOT EXISTS (SELECT 1 FROM org_purges p WHERE p.organization_id = OLD.organization_id) BEGIN SELECT RAISE(ABORT, 'append_only'); END;
DROP TRIGGER history_no_delete;
CREATE TRIGGER history_no_delete BEFORE DELETE ON appointment_history WHEN NOT EXISTS (SELECT 1 FROM org_purges p WHERE p.organization_id = OLD.organization_id) BEGIN SELECT RAISE(ABORT, 'append_only'); END;
DROP TRIGGER payments_no_delete;
CREATE TRIGGER payments_no_delete BEFORE DELETE ON payments WHEN NOT EXISTS (SELECT 1 FROM org_purges p WHERE p.organization_id = OLD.organization_id) BEGIN SELECT RAISE(ABORT, 'append_only'); END;
DROP TRIGGER expenses_no_delete;
CREATE TRIGGER expenses_no_delete BEFORE DELETE ON expenses WHEN NOT EXISTS (SELECT 1 FROM org_purges p WHERE p.organization_id = OLD.organization_id) BEGIN SELECT RAISE(ABORT, 'append_only'); END;
DROP TRIGGER commission_no_delete;
CREATE TRIGGER commission_no_delete BEFORE DELETE ON commission_entries WHEN NOT EXISTS (SELECT 1 FROM org_purges p WHERE p.organization_id = OLD.organization_id) BEGIN SELECT RAISE(ABORT, 'append_only'); END;
DROP TRIGGER cash_no_delete;
CREATE TRIGGER cash_no_delete BEFORE DELETE ON cash_sessions WHEN NOT EXISTS (SELECT 1 FROM org_purges p WHERE p.organization_id = OLD.organization_id) BEGIN SELECT RAISE(ABORT, 'append_only'); END;
DROP TRIGGER stock_no_delete;
CREATE TRIGGER stock_no_delete BEFORE DELETE ON stock_movements WHEN NOT EXISTS (SELECT 1 FROM org_purges p WHERE p.organization_id = OLD.organization_id) BEGIN SELECT RAISE(ABORT, 'append_only'); END;
DROP TRIGGER loyalty_no_delete;
CREATE TRIGGER loyalty_no_delete BEFORE DELETE ON loyalty_ledger WHEN NOT EXISTS (SELECT 1 FROM org_purges p WHERE p.organization_id = OLD.organization_id) BEGIN SELECT RAISE(ABORT, 'append_only'); END;
