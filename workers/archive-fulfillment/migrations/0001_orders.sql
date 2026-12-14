CREATE TABLE archive_orders (
  session_id TEXT PRIMARY KEY,
  round INTEGER,
  recipient TEXT,
  status TEXT NOT NULL CHECK (status IN ('queued', 'awaiting_archive', 'sending', 'accepted', 'needs_review')),
  reason TEXT,
  attempts INTEGER NOT NULL DEFAULT 0,
  first_attempt_at INTEGER,
  next_attempt_at INTEGER NOT NULL,
  mail_payload TEXT,
  provider_id TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX archive_orders_due ON archive_orders (status, next_attempt_at);
