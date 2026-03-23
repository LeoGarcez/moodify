"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Heart, ListMusic, X, TrendingUp } from "lucide-react";
import { useLang } from "@/contexts/lang-context";

type SpotifyPlaylist = {
  id: string;
  name: string;
  images: Array<{ url: string }> | null;
};

type Props = {
  value: string | null;
  onChange: (id: string | null) => void;
};

export function PlaylistPicker({ value, onChange }: Props) {
  const { t } = useLang();
  const [playlists, setPlaylists] = useState<SpotifyPlaylist[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const TOP_OPTIONS = [
    { id: "top:short_term", label: t("picker.topShort") },
    { id: "top:medium_term", label: t("picker.topMedium") },
    { id: "top:long_term", label: t("picker.topLong") },
  ];

  useEffect(() => {
    setLoading(true);
    fetch("/api/playlists")
      .then((r) => r.json())
      .then((d) => setPlaylists(d.playlists ?? []))
      .finally(() => setLoading(false));
  }, []);

  const topOption = TOP_OPTIONS.find((o) => o.id === value);
  const playlistOption = playlists.find((p) => p.id === value) ?? null;

  const selectedLabel =
    value === "liked" ? t("picker.likedSongs")
    : topOption ? topOption.label
    : playlistOption?.name ?? null;

  return (
    <div className="relative">
      <label
        className="block text-xs mb-2 tracking-widest uppercase"
        style={{ color: "#3a3a3a", letterSpacing: "0.15em" }}
      >
        {t("picker.label")}{" "}
        <span style={{ color: "#2a2a2a" }}>{t("picker.optional")}</span>
      </label>

      <button
        type="button"
        id="playlist-picker-btn"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-3 text-sm transition-colors focus:outline-none py-2"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          color: selectedLabel ? "#888" : "#2a2a2a",
        }}
      >
        {selectedLabel ? (
          <>
            <span className="flex-1 text-left truncate">{selectedLabel}</span>
            <X
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: "#444" }}
              onClick={(e) => { e.stopPropagation(); onChange(null); }}
            />
          </>
        ) : (
          <>
            <span className="flex-1 text-left">
              {loading ? t("picker.loading") : t("picker.placeholder")}
            </span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0" style={{ color: "#2a2a2a" }} />
          </>
        )}
      </button>

      {open && !loading && (
        <div
          className="absolute z-20 mt-1 w-full max-h-72 overflow-y-auto"
          style={{
            background: "#0f0f0f",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div
            className="px-4 py-2 text-xs uppercase tracking-widest"
            style={{ color: "#2a2a2a", borderBottom: "1px solid rgba(255,255,255,0.05)", letterSpacing: "0.18em" }}
          >
            {t("picker.spotifyTaste")}
          </div>
          {TOP_OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => { onChange(o.id); setOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors"
              style={{ color: "#555" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <TrendingUp className="w-3.5 h-3.5 shrink-0" style={{ color: "#e8a020" }} />
              <span>{o.label}</span>
            </button>
          ))}

          <div
            className="px-4 py-2 text-xs uppercase tracking-widest"
            style={{ color: "#2a2a2a", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", letterSpacing: "0.18em" }}
          >
            {t("picker.playlists")}
          </div>
          <button
            type="button"
            onClick={() => { onChange("liked"); setOpen(false); }}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors"
            style={{ color: "#555" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <Heart className="w-3.5 h-3.5 shrink-0" style={{ color: "#e8a020" }} />
            <span>{t("picker.likedSongs")}</span>
          </button>
          {playlists.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => { onChange(p.id); setOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors"
              style={{ color: "#555" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              {p.images?.[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.images[0].url} alt={p.name} width={16} height={16} className="shrink-0" style={{ filter: "grayscale(40%)" }} />
              ) : (
                <ListMusic className="w-3.5 h-3.5 shrink-0" style={{ color: "#333" }} />
              )}
              <span className="truncate">{p.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
