CREATE INDEX replies ON comments(parent,id);
CREATE INDEX member_comments ON comments(member,id);
CREATE TABLE follows (
  member TEXT NOT NULL,
  thread TEXT NOT NULL,
  since INTEGER NOT NULL,
  PRIMARY KEY(member,thread)
);
CREATE TABLE inbox (
  member TEXT PRIMARY KEY,
  last_read INTEGER NOT NULL DEFAULT 0
);
