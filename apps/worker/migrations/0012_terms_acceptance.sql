-- Aceite dos Termos de Uso e da Política de Privacidade (checkbox no cadastro/login).
-- Guarda a versão do texto aceita e quando; cada aceite também entra em audit_logs (append-only).
ALTER TABLE users ADD COLUMN terms_version TEXT CHECK (terms_version IS NULL OR length(terms_version) <= 40);
ALTER TABLE users ADD COLUMN terms_accepted_at TEXT;
