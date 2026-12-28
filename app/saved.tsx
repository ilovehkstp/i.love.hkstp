"use client";

import Link from "next/link";
import { useBookmarks } from "./bookmarks";
import { StoryGrid } from "./library";
import { localPath, type Language } from "./locale";
import type { StoryCard } from "./stories";

export function SavedStories({ items, lang }: { items: StoryCard[]; lang: Language }) {
  const ids = useBookmarks();
  const saved = items.filter((story) => ids.includes(story.slug));
  const en = lang === "en";
  return (
    <>
      <p className="result-count">
        {en ? "Bookmarks are saved in this browser only. " : "收藏只會儲存在這個瀏覽器。"}
        <Link href={localPath(lang, "/news")}>{en ? "All articles" : "瀏覽所有文章"}</Link>
      </p>
      {saved.length ? <StoryGrid lang={lang} items={saved} /> : (
        <p className="empty">{en ? "Use the bookmark next to an article to save it here." : "還未有收藏。按文章旁的書籤，就可以在這裏找到它。"}</p>
      )}
    </>
  );
}
