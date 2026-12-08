-- VZ Culture (culture.vz.gay) — Dedicated Cloudflare D1 Schema (binding: DB_CULTURE, database_name: vz_culture_db)
-- Isolated 1-app-1-DB shard (10 GB dedicated capacity, APAC region).

CREATE TABLE IF NOT EXISTS user_connector_secrets (
  actor_key TEXT NOT NULL,
  provider_id TEXT NOT NULL,
  var_key TEXT NOT NULL,
  ciphertext_b64 TEXT NOT NULL,
  iv_b64 TEXT NOT NULL,
  masked_preview TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (actor_key, provider_id, var_key)
);
CREATE INDEX IF NOT EXISTS idx_connector_secrets_actor ON user_connector_secrets(actor_key, provider_id);

CREATE TABLE IF NOT EXISTS fitness_connectors (
  actor_key TEXT NOT NULL,
  provider_id TEXT NOT NULL,
  connected INTEGER NOT NULL DEFAULT 0,
  last_synced_at TEXT,
  synced_activities_count INTEGER NOT NULL DEFAULT 0,
  last_sync_status TEXT,
  last_sync_message TEXT,
  PRIMARY KEY (actor_key, provider_id)
);

CREATE TABLE IF NOT EXISTS cultural_field_notes (
  id TEXT PRIMARY KEY,
  actor_key TEXT NOT NULL,
  pillar TEXT NOT NULL,
  region TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  source_url TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_cultural_field_notes_actor ON cultural_field_notes(actor_key, created_at DESC);

CREATE TABLE IF NOT EXISTS cultural_bookmarks (
  actor_key TEXT NOT NULL,
  item_id TEXT NOT NULL,
  item_type TEXT NOT NULL,
  title TEXT NOT NULL,
  saved_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (actor_key, item_id)
);

CREATE TABLE IF NOT EXISTS cultural_forum_posts (
  id TEXT PRIMARY KEY,
  actor_key TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_handle TEXT NOT NULL,
  topic TEXT NOT NULL,
  region_tag TEXT,
  body TEXT NOT NULL,
  cheers INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_cultural_forum_created ON cultural_forum_posts(created_at DESC);

CREATE TABLE IF NOT EXISTS cultural_forum_replies (
  id TEXT PRIMARY KEY,
  post_id TEXT NOT NULL,
  author_name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_cultural_forum_replies_post ON cultural_forum_replies(post_id, created_at ASC);
