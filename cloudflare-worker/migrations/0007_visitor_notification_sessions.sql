-- Stores random browser-session IDs only to avoid duplicate visit emails on refresh.
-- No IP address, name, email or fingerprint is stored in this table.
CREATE TABLE IF NOT EXISTS visitor_notification_sessions (
  session_key TEXT PRIMARY KEY,
  notified_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
