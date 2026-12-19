CREATE TABLE IF NOT EXISTS profile_aliases (
  alias VARCHAR(36) CHARACTER SET ascii COLLATE ascii_general_ci NOT NULL,
  owner_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  snapshot JSON NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NOT NULL,
  PRIMARY KEY (alias),
  KEY idx_profile_aliases_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
