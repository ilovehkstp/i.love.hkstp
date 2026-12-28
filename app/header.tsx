"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { Icon } from "./icons";

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="I Love HKSTP 首頁">
      <Image src="/heart.svg" width={58} height={52} alt="" />
      I Love HKSTP
    </Link>
  );
}

const links = [
  ["/", "首頁"],
  ["/#stories", "社區故事"],
  ["/news", "園區新聞"],
  ["/#about", "關於我們"],
];

export function Contribute() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button className="contribute" onClick={() => dialog.current?.showModal()}>
        <Icon name="pen" size={19} /> 我要投稿
      </button>
      <dialog ref={dialog} aria-labelledby={titleId}>
        <button className="icon-button close" aria-label="關閉" onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
        <h2 id={titleId}>分享你的園區故事</h2>
        <p>有返工趣事、園區觀察，或者想介紹一個創科團隊？歡迎在 GitHub 寫下標題、故事和相關資料連結。</p>
        <p>投稿需要 GitHub 帳戶，送出後內容會公開顯示。請勿填寫私人聯絡資料或公司機密。</p>
        <a className="contribute" href="https://github.com/ilovehkstp/i.love.hkstp/issues/new?title=%5B投稿%5D%20" target="_blank" rel="noopener noreferrer">
          前往 GitHub 投稿 <Icon name="external" size={18} />
        </a>
      </dialog>
    </>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape") setOpen(false);
    }}>
      <div className="wrap header-inner" onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
        <Logo />
        <nav className={open ? "nav open" : "nav"} id="navigation" aria-label="主要導覽">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="actions">
          <Link className="icon-button" href="/news?saved=1" aria-label="我的收藏" title="我的收藏">
            <Icon name="bookmark" size={24} />
          </Link>
          <Contribute />
          <button className="icon-button menu" aria-controls="navigation" aria-expanded={open}
            aria-label={open ? "關閉選單" : "開啟選單"} onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
