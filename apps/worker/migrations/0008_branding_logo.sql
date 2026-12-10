-- 0008: logo da barbearia (imagem pequena em data URL, sem armazenamento pago de arquivos)
ALTER TABLE org_branding ADD COLUMN logo TEXT CHECK (logo IS NULL OR length(logo) <= 60000);
