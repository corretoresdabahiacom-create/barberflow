-- Limites que valem mesmo com pedidos simultâneos (a rota conta antes de gravar; o banco decide na hora de gravar).
CREATE TRIGGER units_plan_limit BEFORE INSERT ON units
WHEN (SELECT COUNT(*) FROM units u WHERE u.organization_id = NEW.organization_id) >= (
  SELECT p.max_units FROM plans p WHERE p.id = COALESCE((SELECT s.plan_id FROM org_subscriptions s JOIN plans x ON x.id = s.plan_id
    WHERE s.organization_id = NEW.organization_id AND s.status = 'active' AND x.active = 1), 'basico'))
BEGIN SELECT RAISE(ABORT, 'plan_limit'); END;

CREATE TRIGGER professionals_plan_limit_insert BEFORE INSERT ON professionals
WHEN NEW.status = 'active' AND (SELECT COUNT(*) FROM professionals a WHERE a.organization_id = NEW.organization_id AND a.status = 'active') >= (
  SELECT p.max_professionals FROM plans p WHERE p.id = COALESCE((SELECT s.plan_id FROM org_subscriptions s JOIN plans x ON x.id = s.plan_id
    WHERE s.organization_id = NEW.organization_id AND s.status = 'active' AND x.active = 1), 'basico'))
BEGIN SELECT RAISE(ABORT, 'plan_limit'); END;

CREATE TRIGGER professionals_plan_limit_reactivate BEFORE UPDATE OF status ON professionals
WHEN NEW.status = 'active' AND OLD.status <> 'active' AND (SELECT COUNT(*) FROM professionals a WHERE a.organization_id = NEW.organization_id AND a.status = 'active') >= (
  SELECT p.max_professionals FROM plans p WHERE p.id = COALESCE((SELECT s.plan_id FROM org_subscriptions s JOIN plans x ON x.id = s.plan_id
    WHERE s.organization_id = NEW.organization_id AND s.status = 'active' AND x.active = 1), 'basico'))
BEGIN SELECT RAISE(ABORT, 'plan_limit'); END;

-- Mesmo número de MAX_OWNED_ORGS (routes/orgs.ts).
CREATE TRIGGER memberships_owner_limit BEFORE INSERT ON memberships
WHEN NEW.role = 'owner' AND NEW.status = 'active' AND (SELECT COUNT(*) FROM memberships m WHERE m.user_id = NEW.user_id AND m.role = 'owner' AND m.status = 'active') >= 3
BEGIN SELECT RAISE(ABORT, 'org_limit'); END;

-- Mesmo número de MAX_GALLERY (routes/site.ts).
CREATE TRIGGER site_images_gallery_limit BEFORE INSERT ON site_images
WHEN NEW.kind = 'gallery' AND (SELECT COUNT(*) FROM site_images i WHERE i.organization_id = NEW.organization_id AND i.kind = 'gallery') >= 8
BEGIN SELECT RAISE(ABORT, 'gallery_full'); END;

-- Retenção do IP (6 meses, Marco Civil art. 15 e Política de Privacidade): a auditoria segue imutável, com UMA exceção:
-- apagar só o IP de registro com mais de 180 dias. Qualquer outra mudança continua recusada.
DROP TRIGGER audit_no_update;
CREATE TRIGGER audit_no_update BEFORE UPDATE ON audit_logs
WHEN NOT (NEW.ip IS NULL AND OLD.created_at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-180 days')
  AND NEW.id = OLD.id AND NEW.organization_id IS OLD.organization_id AND NEW.actor_user_id IS OLD.actor_user_id AND NEW.action = OLD.action
  AND NEW.entity = OLD.entity AND NEW.entity_id IS OLD.entity_id AND NEW.details IS OLD.details AND NEW.created_at = OLD.created_at)
BEGIN SELECT RAISE(ABORT, 'append_only'); END;
CREATE INDEX idx_audit_ip ON audit_logs(created_at) WHERE ip IS NOT NULL;
CREATE INDEX idx_auth_sessions_expires ON auth_sessions(expires_at);
