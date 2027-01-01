-- Keep large fields out of feed, moderation and search queries.
CREATE TABLE story_photos (
  media TEXT PRIMARY KEY,
  src TEXT NOT NULL CHECK(length(src) <= 524311)
);

CREATE TRIGGER purge_story_photo AFTER UPDATE OF status ON posts
WHEN NEW.status IN ('rejected','withdrawn') AND OLD.media LIKE 'd1:%'
BEGIN
  DELETE FROM story_photos WHERE media=OLD.media;
  UPDATE posts SET media=NULL, alt='' WHERE id=NEW.id;
END;
