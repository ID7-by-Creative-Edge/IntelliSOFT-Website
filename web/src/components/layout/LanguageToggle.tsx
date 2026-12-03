"use client";

import { useEffect, useState } from "react";

const COOKIE = "googtrans";
type Lang = "en" | "fr";

function currentLang(): Lang {
  return /googtrans=\/en\/fr/.test(document.cookie) ? "fr" : "en";
}

/** `/en/en` tells Google Translate the target is the same as the source, i.e. "show the original". */
function applyLang(lang: Lang) {
  const value = `/en/${lang}`;
  const domain = location.hostname;
  document.cookie = `${COOKIE}=; path=/; max-age=0`;
  document.cookie = `${COOKIE}=; path=/; domain=.${domain}; max-age=0`;
  document.cookie = `${COOKIE}=${value}; path=/`;
  document.cookie = `${COOKIE}=${value}; path=/; domain=.${domain}`;
  location.reload();
}

/** EN / FR pill in the header, driving the hidden Google Translate widget (see GoogleTranslate.tsx). */
export function LanguageToggle() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => setLang(currentLang()), []);

  const choose = (next: Lang) => {
    if (next === lang) return;
    applyLang(next);
  };

  return (
    <div className="lang-toggle notranslate" role="group" aria-label="Language">
      <button type="button" className={lang === "en" ? "is-active" : undefined} aria-pressed={lang === "en"} onClick={() => choose("en")}>
        EN
      </button>
      <button type="button" className={lang === "fr" ? "is-active" : undefined} aria-pressed={lang === "fr"} onClick={() => choose("fr")}>
        FR
      </button>
    </div>
  );
}
