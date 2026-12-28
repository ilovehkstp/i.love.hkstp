"use client";

import { Suspense, useEffect, useState, type ComponentProps } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { localPath, type Language } from "./locale";

const preference = "ilovehkstp:language";
const session = "ilovehkstp:visit";
const declined = "ilovehkstp:declined";

function remember(lang: Language, stay = false) {
  try {
    localStorage.setItem(preference, lang);
    sessionStorage.setItem(session, "1");
    if (stay) localStorage.setItem(declined, lang);
    else localStorage.removeItem(declined);
  } catch {
    // Language links still work when storage is disabled.
  }
}

// The archive is server-rendered per request. Include its filters in the HTML
// so the link also works before hydration and when opened in a new tab.
function LanguageLink({ href, ...props }: ComponentProps<"a">) {
  const query = useSearchParams().toString();
  return <a {...props} href={query ? `${href}?${query}` : href} />;
}

export function LanguageSwitch({ lang }: { lang: Language }) {
  const pathname = usePathname();
  const en = lang === "en";
  const other = en ? "zh" : "en";
  const path = en ? pathname.slice(3) || "/" : pathname;
  const destination = localPath(other, path);
  const [suggest, setSuggest] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function chooseLanguage() {
      const saved = localStorage.getItem(preference);
      const returning = saved !== null || localStorage.getItem("ilovehkstp:bookmarks") !== null;
      const firstPage = !sessionStorage.getItem(session);
      const landing = location.pathname === "/" && !location.hash;
      // Restore a saved home preference before considering the network location.
      if (landing && saved === "en") {
        location.replace("/en" + location.search);
        return;
      }
      if (!firstPage) return;
      // A direct article or language link takes precedence on a first visit.
      if (!returning && !landing) {
        remember(lang);
        return;
      }
      let interacted = false;
      const { signal } = controller;
      for (const event of ["pointerdown", "keydown", "scroll"]) {
        window.addEventListener(event, () => { interacted = true; }, { once: true, signal });
      }
      let language: Language | null = null;
      try {
        const response = await fetch("/api/language", {
          signal: AbortSignal.any([signal, AbortSignal.timeout(3000)]), cache: "no-store",
        });
        if (response.ok) {
          const result = (await response.json()).language;
          if (result === "en" || result === "zh") language = result;
        }
      } catch {
        // A failed lookup still counts as a visit.
      }
      if (signal.aborted || sessionStorage.getItem(session)) return;
      controller.abort();
      sessionStorage.setItem(session, "1");
      if (localStorage.getItem(preference) !== saved) return;
      if (!returning) {
        const initial = !interacted && language && location.pathname === "/" && !location.hash ? language : lang;
        localStorage.setItem(preference, initial);
        if (initial !== lang) location.replace("/en" + location.search);
        return;
      }
      if (language && language !== lang && localStorage.getItem(declined) !== lang) {
        setSuggest(true);
      }
    }
    // Storage or geolocation can be unavailable. Keep the requested page in that case.
    chooseLanguage().catch(() => {});
    return () => controller.abort();
  }, [lang]);

  function switchToOther() {
    remember(other);
    setSuggest(false);
    location.assign(destination + location.search + location.hash);
  }

  function stay() {
    remember(lang, true);
    setSuggest(false);
  }

  const link: ComponentProps<"a"> = {
    className: "language",
    href: destination,
    hrefLang: en ? "zh-HK" : "en",
    "aria-label": en ? "切換至繁體中文" : "Switch to English",
    children: en ? "繁中" : "EN",
    onClick(event) {
      event.currentTarget.href = destination + location.search + location.hash;
      remember(other);
    },
  };

  return (
    <>
      <Suspense fallback={<a {...link} />}>
        <LanguageLink {...link} />
      </Suspense>
      {suggest && (
        <aside role="region" aria-label="Language · 語言" className="language-prompt" lang={en ? "zh-HK" : "en"}>
          <strong>{en ? "想用繁體中文閱讀嗎？" : "Prefer to read in English?"}</strong>
          <p>{en ? "根據你的連線地區，建議使用繁體中文。" : "English is suggested for your region."}</p>
          <div>
            <button className="contribute" onClick={switchToOther}>{en ? "切換至繁體中文" : "Switch to English"}</button>
            <button className="stay" onClick={stay}>{en ? "Keep English" : "保留繁中"}</button>
          </div>
        </aside>
      )}
    </>
  );
}
