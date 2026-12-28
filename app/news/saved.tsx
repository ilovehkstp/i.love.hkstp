"use client";

import Link from "next/link";
import { useBookmarks } from "../bookmarks";
import { StoryGrid } from "../library";
import { stories } from "../stories";

export function SavedStories() {
  const ids = useBookmarks();
  const saved = stories.filter((story) => ids.includes(story.slug));
  return (
    <>
      <p className="result-count">收藏只會儲存在這個瀏覽器。<Link href="/news">瀏覽所有文章</Link></p>
      {saved.length ? <StoryGrid items={saved} /> : (
        <p className="empty">還未有收藏。按文章旁的書籤，就可以在這裏找到它。</p>
      )}
    </>
  );
}
