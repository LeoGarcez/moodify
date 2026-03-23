"use client";

import { useLang } from "@/contexts/lang-context";

export function GhostArtists({ names }: { names: string[] }) {
  const { theme } = useLang();

  if (names.length === 0) return null;

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 flex flex-col justify-around px-4 md:px-12 py-8 gap-2">
        {names.map((name, i) => (
          <div
            key={name}
            className="font-bold leading-none tracking-tight whitespace-nowrap"
            style={{
              fontSize: "clamp(2rem, 7vw, 5.5rem)",
              color: theme === "light"
                ? `rgba(0,0,0,${0.04 + i * 0.004})`
                : `rgba(255,255,255,${0.022 + i * 0.003})`,
              transform: i % 2 === 0 ? "translateX(-1%)" : "translateX(1%)",
              letterSpacing: "-0.02em",
            }}
          >
            {name}
          </div>
        ))}
      </div>
      <div
        className="absolute inset-0"
        style={{
          background: theme === "light"
            ? "linear-gradient(to bottom, var(--bg) 0%, transparent 18%, transparent 82%, var(--bg) 100%)"
            : "linear-gradient(to bottom, #080808 0%, transparent 18%, transparent 82%, #080808 100%)",
        }}
      />
    </div>
  );
}
