import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { D1Database } from "@cloudflare/workers-types";
import { enabled } from "@/app/_community/settings";
import { siteOrigin } from "@/app/site";
import { communityRss } from "./rss";

export async function digestResponse(lang: "en" | "zh") {
  if (!enabled) return new Response(null,{status:404});
  try {
    const {COMMUNITY_DB} = getCloudflareContext().env as { COMMUNITY_DB?: D1Database };
    if (COMMUNITY_DB) return await communityRss(COMMUNITY_DB,siteOrigin,lang);
  } catch {
    // Signal an unavailable feed to subscribers instead of returning an empty issue.
  }
  return new Response(null,{status:503,headers:{"Retry-After":"300"}});
}
