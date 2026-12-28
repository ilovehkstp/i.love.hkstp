import type { Metadata } from "next";
import Link from "next/link";
import { Header, Logo } from "./header";
import { siteOrigin } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "I Love HKSTP｜香港科學園獨立社區",
    template: "%s｜I Love HKSTP",
  },
  description: "香港科學園的獨立社區平台，分享園區生活、創科新聞和社區故事。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-HK">
      <body>
        <Header />
        {children}
        <footer>
          <div className="wrap footer-inner">
            <Logo />
            <p>本站為獨立社區項目，並非香港科技園公司官方網站，亦未獲其贊助或授權代表。</p>
            <Link href="/#about">關於我們</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
