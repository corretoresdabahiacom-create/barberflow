-- Segunda tranca, no próprio banco: vale mesmo que uma rota nova esqueça a conferência.

-- Convite de equipe só vira vínculo de quem tem o MESMO e-mail, verificado.
CREATE TRIGGER memberships_claim_verified BEFORE UPDATE OF user_id ON memberships
WHEN NEW.user_id IS NOT OLD.user_id AND NOT EXISTS (
  SELECT 1 FROM users u WHERE u.id = NEW.user_id AND u.email_verified = 1 AND u.email_norm = OLD.invited_email)
BEGIN SELECT RAISE(ABORT, 'invite_email_mismatch'); END;

-- Acesso do cliente ao próprio cadastro: exige e-mail verificado (e igual ao do cadastro, quando o vínculo é pelo e-mail).
CREATE TRIGGER customer_accounts_verified BEFORE INSERT ON customer_accounts
WHEN NOT EXISTS (
  SELECT 1 FROM users u JOIN customers c ON c.organization_id = NEW.organization_id AND c.id = NEW.customer_id
   WHERE u.id = NEW.user_id AND u.email_verified = 1 AND (NEW.method <> 'verified_email' OR c.email_norm = u.email_norm))
BEGIN SELECT RAISE(ABORT, 'customer_email_mismatch'); END;

-- A soma dos pagamentos nunca passa do total do atendimento.
CREATE TRIGGER payments_no_overpay BEFORE INSERT ON payments
WHEN (SELECT COALESCE(SUM(p.amount_cents), 0) FROM payments p WHERE p.organization_id = NEW.organization_id AND p.appointment_id = NEW.appointment_id) + NEW.amount_cents
   > (SELECT a.total_cents FROM appointments a WHERE a.organization_id = NEW.organization_id AND a.id = NEW.appointment_id)
BEGIN SELECT RAISE(ABORT, 'overpayment'); END;
