ALTER TABLE inbox ADD COLUMN nickname TEXT NOT NULL DEFAULT '' CHECK(length(nickname)<=40);
ALTER TABLE inbox ADD COLUMN replies_only INTEGER NOT NULL DEFAULT 0 CHECK(replies_only IN (0,1));
