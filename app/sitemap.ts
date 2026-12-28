import type { MetadataRoute } from "next";
import { siteOrigin } from "./site";
import { storiesFor } from "./stories";
import { alternates } from "./locale";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/news", "/faq", ...storiesFor("zh").map(({ slug }) => "/news/" + slug)];
  return paths.flatMap((path) => (["zh", "en"] as const).map((lang) => {
    const { canonical, languages } = alternates(lang, path);
    return { url: siteOrigin + canonical, alternates: { languages } };
  }));
}
