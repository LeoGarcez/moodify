"use client";

import { useLang } from "@/contexts/lang-context";
import { LangSwitcher } from "@/components/lang-switcher";

interface Props {
  topArtistNames: string[];
  topGenres: string[];
  hue1: number;
  hue2: number;
}

export function DashboardHeading({ topArtistNames, topGenres, hue1, hue2 }: Props) {
  const { t } = useLang();

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <div className="label-tag" style={{ color: `hsl(${hue1}, 70%, 55%)` }}>
          <div className="cinematic-divider" style={{ background: `hsl(${hue1}, 70%, 45%)` }} />
          {topGenres.length > 0
            ? topGenres.slice(0, 2).join(" · ")
            : topArtistNames.length > 0
            ? t("dashboard.tunedTo")
            : t("dashboard.describeVibe")}
        </div>
        <LangSwitcher />
      </div>

      <h1
        className="font-bold leading-none tracking-tight"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--text-primary)" }}
      >
        {t("dashboard.whats")}
        <br />
        <span
          style={{
            background: `linear-gradient(135deg, hsl(${hue1},70%,55%) 0%, hsl(${hue2},70%,60%) 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {t("dashboard.mood")}
        </span>
      </h1>

      {topArtistNames.length > 0 && (
        <p className="mt-3 text-xs tracking-widest uppercase" style={{ color: "var(--text-dim)" }}>
          {t("dashboard.basedOn")}{" "}
          {topArtistNames.slice(0, 3).join(", ")}
          {topArtistNames.length > 3 && ` ${t("dashboard.andMore")}`}
        </p>
      )}
    </div>
  );
}
