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

export const repository = "ilovehkstp/i.love.hkstp";
export const issuesUrl = "https://github.com/" + repository + "/issues";
export const submitUrl = issuesUrl + "/new?title=%5B%E6%8A%95%E7%A8%BF%5D%20";
