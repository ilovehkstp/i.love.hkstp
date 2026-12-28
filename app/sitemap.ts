import type { MetadataRoute } from "next";
import { siteOrigin } from "./site";
import { stories } from "./stories";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteOrigin}/` },
    { url: `${siteOrigin}/news` },
    ...stories.map(({ slug }) => ({ url: `${siteOrigin}/news/${slug}` })),
  ];
}
