import { siteOrigin } from "./site";

export type Language = "zh" | "en";

export function localPath(lang: Language, path = "/") {
  if (lang === "zh") return path;
  return path === "/" ? "/en" : "/en" + path;
}

export function alternates(lang: Language, path = "/") {
  return {
    canonical: localPath(lang, path),
    languages: {
      "zh-HK": siteOrigin + path,
      en: siteOrigin + localPath("en", path),
      "x-default": siteOrigin + path,
    },
  };
}
