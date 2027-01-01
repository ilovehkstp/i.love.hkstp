CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  byline TEXT NOT NULL,
  category TEXT NOT NULL,
  receipt TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','published','rejected','withdrawn')),
  created INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX posts_queue ON posts(status, id);

-- Article slugs and decimal post IDs occupy distinct thread namespaces.
CREATE TABLE comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  thread TEXT NOT NULL,
  parent INTEGER REFERENCES comments(id),
  member TEXT NOT NULL,
  byline TEXT NOT NULL,
  body TEXT NOT NULL,
  created INTEGER NOT NULL DEFAULT (unixepoch()),
  removed INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX comments_thread ON comments(thread, id);
CREATE TABLE votes (
  thread TEXT NOT NULL,
  member TEXT NOT NULL,
  value INTEGER NOT NULL CHECK(value IN (-1,1)),
  PRIMARY KEY(thread,member)
);
CREATE TABLE bookmarks (
  member TEXT NOT NULL,
  slug TEXT NOT NULL,
  PRIMARY KEY(member,slug)
);
CREATE TABLE reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  thread TEXT NOT NULL,
  comment INTEGER REFERENCES comments(id),
  reason TEXT NOT NULL,
  reporter TEXT NOT NULL,
  resolved INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX reports_queue ON reports(resolved,id);
CREATE TABLE moderation_log (
  id INTEGER PRIMARY KEY,
  moderator TEXT NOT NULL,
  action TEXT NOT NULL,
  target INTEGER NOT NULL,
  created INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE TABLE rate_limits (
  bucket TEXT PRIMARY KEY,
  expires INTEGER NOT NULL,
  hits INTEGER NOT NULL
);
CREATE INDEX rate_expiry ON rate_limits(expires);
