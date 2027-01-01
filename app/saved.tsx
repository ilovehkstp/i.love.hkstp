"use client";

import Link from "next/link";
import { useCommunity } from "./_community/client";
import { useBookmarks } from "./bookmarks";
import { StoryGrid } from "./library";
import { localPath, type Language } from "./locale";
import type { StoryCard } from "./stories";

export function SavedStories({ items, lang }: { items: StoryCard[]; lang: Language }) {
  const { member, account, syncFailed, loading } = useCommunity();
  const ids = useBookmarks();
  const saved = items.filter((story) => ids.includes(story.slug));
  const en = lang === "en";
  if (loading || (member && (syncFailed || !account))) return <p className="result-count" role="status">
    {syncFailed ? (en ? "Bookmark sync failed. Reload to retry." : "收藏同步失敗，請重新載入。")
      : (en ? "Loading bookmarks…" : "正在載入收藏…")}
  </p>;
  return (
    <>
      <p className="result-count">
        {member ? (en ? "Synced to your account. " : "已同步到你的帳戶。") : en ? "Bookmarks are saved in this browser only. " : "收藏只會儲存在這個瀏覽器。"}
        <Link href={localPath(lang, "/news")}>{en ? "All articles" : "瀏覽所有文章"}</Link>
      </p>
      {saved.length ? <StoryGrid lang={lang} items={saved} /> : (
        <p className="empty">{en ? "Use the bookmark next to an article to save it here." : "還未有收藏。按文章旁的書籤，就可以在這裏找到它。"}</p>
      )}
    </>
  );
}
