"use client";

import { useLang } from "@/contexts/lang-context";
import type { Lang } from "@/lib/i18n";

const LANGS: Lang[] = ["en", "pt", "es"];

export function LangSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex items-center gap-1">
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          <button
            onClick={() => setLang(l)}
            className="text-xs uppercase tracking-widest transition-colors"
            style={{
              color: lang === l ? "#e8a020" : "#333",
              letterSpacing: "0.12em",
              fontFamily: "var(--font-geist-mono)",
            }}
            onMouseEnter={(e) => {
              if (lang !== l) e.currentTarget.style.color = "#666";
            }}
            onMouseLeave={(e) => {
              if (lang !== l) e.currentTarget.style.color = "#333";
            }}
          >
            {l}
          </button>
          {i < LANGS.length - 1 && (
            <span style={{ color: "#222", fontSize: "0.5rem" }}>◆</span>
          )}
        </span>
      ))}
    </div>
  );
}
