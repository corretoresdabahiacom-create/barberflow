-- 0009: layout (tema) e personalização avançada por barbearia + site público da barbearia
ALTER TABLE org_branding ADD COLUMN theme TEXT NOT NULL DEFAULT 'premium-dark' CHECK (theme IN ('premium-dark','modern-light','black-red','elegant-wood','modern-blue'));
ALTER TABLE org_branding ADD COLUMN custom TEXT CHECK (custom IS NULL OR length(custom) <= 600);

CREATE TABLE org_sites (
  organization_id TEXT PRIMARY KEY REFERENCES organizations(id),
  slug TEXT NOT NULL UNIQUE CHECK (length(slug) BETWEEN 3 AND 60),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  draft TEXT NOT NULL CHECK (length(draft) <= 8000),
  published TEXT CHECK (published IS NULL OR length(published) <= 8000),
  published_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE site_images (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organizations(id),
  kind TEXT NOT NULL CHECK (kind IN ('banner','gallery')),
  mime TEXT NOT NULL CHECK (mime IN ('image/jpeg','image/png','image/webp')),
  data TEXT NOT NULL CHECK (length(data) <= 180000),
  created_at TEXT NOT NULL
);
CREATE INDEX idx_site_images_org ON site_images(organization_id, kind, created_at);
