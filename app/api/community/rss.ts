import type { D1Database } from "@cloudflare/workers-types";

function escapeXml(text: string) {
  return text.replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "")
    .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
    .replaceAll('"',"&quot;").replaceAll("'","&apos;");
}

type Entry = {id: number; title:string; publish_at:number};
export async function communityRss(db: D1Database, origin:string, lang:"en" | "zh") {
  const en = lang === "en";
  const url = origin + (en ? "/en" : "") + "/community";
  const {results} = await db.prepare(`SELECT id,title,publish_at FROM visible_posts
    ORDER BY publish_at DESC, id DESC LIMIT 50`).all<Entry>();
  const name = en ? "Community stories" : "讀者投稿";
  const items = results.map(entry => {
    const link = url + "/" + entry.id;
    return `<item>
<title>${escapeXml(entry.title)}</title>
<link>${link}</link>
<guid isPermaLink="true">${link}</guid>
<pubDate>${new Date(entry.publish_at * 1000).toUTCString()}</pubDate>
</item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>I Love HKSTP · ${name}</title>
<link>${url}</link><description>${name}</description>
<language>${en ? "en" : "zh-HK"}</language>
${items.join("\n")}
</channel></rss>`;
  return new Response(xml, {headers:{
    "Content-Type":"application/rss+xml; charset=utf-8",
    "Cache-Control":"no-store",
    "X-Content-Type-Options":"nosniff",
  }});
}
