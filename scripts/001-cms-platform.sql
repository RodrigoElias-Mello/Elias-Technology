CREATE TABLE IF NOT EXISTS content_blocks (
  key text PRIMARY KEY,
  draft jsonb NOT NULL,
  published jsonb,
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz,
  updated_by text
);

CREATE TABLE IF NOT EXISTS content_versions (
  id serial PRIMARY KEY,
  block_key text NOT NULL REFERENCES content_blocks(key) ON DELETE CASCADE,
  data jsonb NOT NULL,
  author_email text,
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS content_versions_block_idx ON content_versions (block_key, created_at DESC);

CREATE TABLE IF NOT EXISTS media (
  id serial PRIMARY KEY,
  url text NOT NULL,
  pathname text NOT NULL,
  filename text NOT NULL,
  content_type text NOT NULL,
  size integer NOT NULL,
  alt text NOT NULL DEFAULT '',
  uploaded_by text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'novo',
  ADD COLUMN IF NOT EXISTS source text NOT NULL DEFAULT 'site',
  ADD COLUMN IF NOT EXISTS consent_at timestamptz,
  ADD COLUMN IF NOT EXISTS ip_hash text,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status);
CREATE INDEX IF NOT EXISTS leads_created_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_ip_created_idx ON leads (ip_hash, created_at);

CREATE TABLE IF NOT EXISTS lead_notes (
  id serial PRIMARY KEY,
  lead_id integer NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  kind text NOT NULL DEFAULT 'note',
  body text NOT NULL,
  author_email text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS lead_notes_lead_idx ON lead_notes (lead_id, created_at DESC);

CREATE TABLE IF NOT EXISTS analytics_events (
  id bigserial PRIMARY KEY,
  type text NOT NULL,
  path text,
  label text,
  referrer text,
  device text,
  locale text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS analytics_events_created_idx ON analytics_events (created_at DESC, type);

CREATE TABLE IF NOT EXISTS audit_logs (
  id serial PRIMARY KEY,
  actor_email text,
  action text NOT NULL,
  entity text NOT NULL,
  entity_id text,
  summary text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS audit_logs_created_idx ON audit_logs (created_at DESC);
