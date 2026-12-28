"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./icons";
import type { Language } from "./locale";

const key = "ilovehkstp:bookmarks";

function subscribe(sync: () => void) {
  window.addEventListener("storage", sync);
  window.addEventListener(key, sync);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener(key, sync);
  };
}

function snapshot() {
  try {
    return localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}

export function useBookmarks() {
  const saved = useSyncExternalStore(subscribe, snapshot, () => "");
  return saved.split(",").filter(Boolean);
}

export function Bookmark({ slug, title, lang }: { slug: string; title: string; lang: Language }) {
  const saved = useBookmarks();
  const active = saved.includes(slug);
  const action = lang === "en" ? (active ? "Remove bookmark" : "Bookmark") : active ? "取消收藏" : "收藏文章";
  function toggle() {
    try {
      const updated = active ? saved.filter((id) => id !== slug) : [...saved, slug];
      localStorage.setItem(key, updated.join(","));
      window.dispatchEvent(new Event(key));
    } catch {
      window.alert(lang === "en" ? "Allow browser storage to save bookmarks." : "無法儲存收藏，請允許瀏覽器使用本機儲存空間。");
    }
  }
  return (
    <button className="icon-button bookmark" onClick={toggle} aria-pressed={active}
      aria-label={action + " " + title} title={action}>
      <Icon name="bookmark" size={21}/>
    </button>
  );
}
