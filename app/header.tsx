"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { Icon } from "./icons";
import { localPath, type Language } from "./locale";
import { Instructions } from "./submission";
import { Login, enabled } from "./_community/client";
import { LanguageSwitch } from "./language-switch";

type Props = { lang: Language };

export function Logo({ lang }: Props) {
  return (
    <Link className="logo" href={localPath(lang)} aria-label={lang === "en" ? "I Love HKSTP home" : "I Love HKSTP 首頁"}>
      <Image src="/heart.svg" width={58} height={52} alt="" />
      I Love HKSTP
    </Link>
  );
}

export function Contribute({ lang }: Props) {
  const en = lang === "en";
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  if (enabled) return <Link className="contribute" href={localPath(lang, "/submit")}>
    <Icon name="pen" size={19} /> {en ? "Submit" : "我要投稿"}
  </Link>;
  return (
    <>
      <button className="contribute" onClick={() => dialog.current?.showModal()}>
        <Icon name="pen" size={19} /> {en ? "Submit" : "我要投稿"}
      </button>
      <dialog ref={dialog} aria-labelledby={titleId}>
        <button className="icon-button close" aria-label={en ? "Close" : "關閉"} onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
        <h2 id={titleId}>{en ? "Share your story" : "分享你的園區故事"}</h2>
        <Instructions lang={lang} />
        <Link className="guide" onClick={() => dialog.current?.close()} href={localPath(lang, "/faq#submit")}>
          {en ? "Submission guide and FAQ" : "投稿指南及常見問題"}
        </Link>
      </dialog>
    </>
  );
}

export function Header({ lang }: Props) {
  const en = lang === "en";
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const home = localPath(lang);
  const links = [
    [home, en ? "Home" : "首頁"],
    [enabled ? localPath(lang, "/community") : home + "#community", en ? "Community" : "社區投稿"],
    [localPath(lang, "/news"), en ? "News" : "園區新聞"],
    [home + "#about", en ? "About" : "關於我們"],
    [localPath(lang, "/faq"), "FAQ"],
  ];
  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape") setOpen(false);
    }}>
      <div className="wrap header-inner" onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
        <Logo lang={lang} />
        <nav className={open ? "nav open" : "nav"} id="navigation" aria-label={en ? "Navigation" : "主要導覽"}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
          ))}
          <Login lang={lang} />
        </nav>
        <div className="actions">
          <LanguageSwitch lang={lang} />
          <Link className="icon-button saved-link" href={localPath(lang, "/news?saved=1")}
            aria-label={en ? "Bookmarks" : "我的收藏"} title={en ? "Bookmarks" : "我的收藏"}>
            <Icon name="bookmark" size={24} />
          </Link>
          <Contribute lang={lang} />
          <button className="icon-button menu" aria-controls="navigation" aria-expanded={open}
            aria-label={open ? (en ? "Close menu" : "關閉選單") : (en ? "Open menu" : "開啟選單")} onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
