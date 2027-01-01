ALTER TABLE posts ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0 CHECK (pinned IN (0,1));
ALTER TABLE posts ADD COLUMN tags TEXT NOT NULL DEFAULT '';
CREATE INDEX forum_order ON posts(status,pinned DESC,id DESC);
CREATE INDEX forum_categories ON posts(status,category,pinned DESC,id DESC);
