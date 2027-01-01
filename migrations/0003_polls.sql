ALTER TABLE posts ADD COLUMN poll TEXT;
CREATE TABLE ballots (
  post INTEGER NOT NULL REFERENCES posts(id),
  member TEXT NOT NULL,
  choice INTEGER NOT NULL,
  PRIMARY KEY(post,member)
);
