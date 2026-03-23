"use client";

import { motion } from "framer-motion";
import { ExternalLink, RefreshCw } from "lucide-react";
import { TrackList } from "./track-list";
import type { SpotifyTrack, SpotifyPlaylist, ClaudeTrackSuggestion } from "@/types/spotify";
import { useLang } from "@/contexts/lang-context";

interface PlaylistSummaryProps {
  playlist: SpotifyPlaylist;
  tracks: Array<{ track: SpotifyTrack; suggestion: ClaudeTrackSuggestion }>;
  found: number;
  total: number;
  onReset: () => void;
}

export function PlaylistSummary({
  playlist,
  tracks,
  found,
  total,
  onReset,
}: PlaylistSummaryProps) {
  const { t } = useLang();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Success header */}
      <div className="text-center space-y-3 pt-4">
        <motion.div
          className="mx-auto h-px"
          initial={{ width: 0 }}
          animate={{ width: "3rem" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ background: "#e8a020" }}
        />

        <div className="label-tag justify-center mt-4">
          {t("summary.saved")}
        </div>

        <h2
          className="font-bold leading-tight"
          style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)", color: "var(--text-primary)" }}
        >
          {playlist.name}
        </h2>
        <p className="text-xs tracking-widest" style={{ color: "var(--text-dim)" }}>
          {t("summary.matched", { found, total })}
        </p>

        <div className="flex justify-center gap-3 pt-2">
          <a
            href={playlist.external_urls.spotify}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {t("summary.openSpotify")}
          </a>
          <button
            onClick={onReset}
            className="btn-ghost flex items-center gap-2 text-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {t("summary.newPlaylist")}
          </button>
        </div>
      </div>

      {/* Track list */}
      <div>
        <div
          className="flex items-center justify-between pb-3 mb-2"
          style={{ borderBottom: "1px solid var(--border-subtle)" }}
        >
          <span className="label-tag">{t("summary.tracksAdded")}</span>
          <span className="text-xs" style={{ color: "var(--text-dim)" }}>{tracks.length}</span>
        </div>
        <TrackList tracks={tracks} />
      </div>
    </motion.div>
  );
}
