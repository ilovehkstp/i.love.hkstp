ALTER TABLE posts ADD COLUMN publish_at INTEGER;
UPDATE posts SET publish_at=created WHERE status='published';
CREATE INDEX publication_dates ON posts(status,publish_at DESC,id DESC);
CREATE VIEW visible_posts AS SELECT * FROM posts
  WHERE status='published' AND publish_at <= unixepoch();
