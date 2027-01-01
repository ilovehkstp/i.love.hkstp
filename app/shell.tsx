import type { Metadata } from "next";
import Link from "next/link";
import { Header, Logo } from "./header";
import { localPath, type Language } from "./locale";
import { siteOrigin } from "./site";
import "./globals.css";
import { enabled } from "./_community/settings";
import { CommunityProvider } from "./_community/client";

export function siteMetadata(lang: Language): Metadata {
  const en = lang === "en";
  return {
    metadataBase: new URL(siteOrigin),
    title: {
      default: en ? "I Love HKSTP | Hong Kong Science Park Community" : "I Love HKSTP｜香港科學園獨立社區",
      template: en ? "%s | I Love HKSTP" : "%s｜I Love HKSTP",
    },
    description: en
      ? "An independent publication covering everyday life, technology and community stories at Hong Kong Science Park."
      : "香港科學園的獨立社區平台，分享園區生活、創科新聞和社區故事。",
  };
}

export function Shell({ children, lang }: { children: React.ReactNode; lang: Language }) {
  const en = lang === "en";
  return (
    <html lang={en ? "en" : "zh-HK"}>
      <head>
        {enabled && <link rel="alternate" type="application/rss+xml" title="I Love HKSTP" href={localPath(lang, "/community.xml")} />}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KNWSLX7X" />
        <script>{`
          window.dataLayer = window.dataLayer || [];
          function gtag() { dataLayer.push(arguments); }
          gtag('js', new Date());
        `}</script>
      </head>
      <body>
        <CommunityProvider>
          <Header lang={lang} />
          {children}
        </CommunityProvider>
        <footer>
          <div className="wrap footer-inner">
            <Logo lang={lang} />
            <p>{en ? "An independent community project. We are not affiliated with, sponsored by or authorised to represent HKSTP." : "本站為獨立社區項目，並非香港科技園公司官方網站，亦未獲其贊助或授權代表。"}</p>
            <Link href={localPath(lang, "/faq")}>FAQ</Link>
            <Link href={localPath(lang) + "#about"}>{en ? "About" : "關於我們"}</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
