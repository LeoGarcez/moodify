"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, AlertCircle, RefreshCw, Music2, RotateCcw } from "lucide-react";
import { PlaylistSummary } from "./playlist-summary";
import { PlaylistPicker } from "./playlist-picker";
import type {
  ClaudeTrackSuggestion,
  SpotifyTrack,
  SpotifyPlaylist,
} from "@/types/spotify";
import { useLang } from "@/contexts/lang-context";

interface MoodFormProps {
  topArtistNames?: string[];
  topGenres?: string[];
  playlistsUsed?: number;
  playlistLimit?: number;
}

type State =
  | { status: "idle" }
  | { status: "generating" }
  | {
      status: "tracks_ready";
      suggestions: ClaudeTrackSuggestion[];
      mode: "ai" | "related";
      seedArtists: string[];
    }
  | {
      status: "creating_stream";
      suggestions: ClaudeTrackSuggestion[];
      foundTracks: Array<{ track: SpotifyTrack; suggestion: ClaudeTrackSuggestion }>;
      total: number;
      mode: "ai" | "related";
      seedArtists: string[];
    }
  | {
      status: "done";
      playlist: SpotifyPlaylist;
      tracks: Array<{ track: SpotifyTrack; suggestion: ClaudeTrackSuggestion }>;
      found: number;
      total: number;
    }
  | { status: "error"; message: string };

export function MoodForm({ topArtistNames = [], topGenres = [], playlistsUsed = 0, playlistLimit = 2 }: MoodFormProps) {
  const { t, arr, lang, theme } = useLang();
  const moodExamples = arr("form.moodExamples");
  const [usedCount, setUsedCount] = useState(playlistsUsed);
  const isAtLimit = usedCount >= playlistLimit;
  const [mood, setMood] = useState("");
  const [playlistName, setPlaylistName] = useState("");
  const [basePlaylistId, setBasePlaylistId] = useState<string | null>(null);
  const [energy, setEnergy] = useState(3);
  const [state, setState] = useState<State>({ status: "idle" });
  const [replacementsLeft, setReplacementsLeft] = useState(5);
  const [replacingIndex, setReplacingIndex] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim() || mood.trim().length < 3) return;
    if (isAtLimit) {
      setState({ status: "error", message: t("form.limitReached", { n: playlistLimit }) });
      return;
    }

    setState({ status: "generating" });

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
          mood: mood.trim(),
          basePlaylistId,
          energy,
          lang,
          baselineArtists: basePlaylistId ? [] : topArtistNames.slice(0, 10),
          baselineGenres: basePlaylistId ? [] : topGenres.slice(0, 8),
        }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      setState({ status: "error", message: data.error ?? t("form.error.generate") });
      return;
    }

    setPlaylistName(`Moodify: ${mood.trim().slice(0, 50)}`);
    setState({
      status: "tracks_ready",
      suggestions: data.suggestions,
      mode: data.mode ?? "ai",
      seedArtists: data.seedArtists ?? [],
    });
  };

  const handleCreatePlaylist = async () => {
    if (state.status !== "tracks_ready") return;
    const suggestions = state.suggestions;

    setState({
      status: "creating_stream",
      suggestions,
      foundTracks: [],
      total: suggestions.length,
      mode: state.mode,
      seedArtists: state.seedArtists,
    });

    const res = await fetch("/api/playlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        suggestions,
        mood: mood.trim(),
        playlistName: playlistName.trim() || `Moodify: ${mood.trim().slice(0, 50)}`,
      }),
    });

    // Non-streaming error (auth, limit, etc.)
    if (!res.ok || !res.body) {
      const data = await res.json().catch(() => ({}));
      setState({ status: "error", message: data.error ?? t("form.error.playlist") });
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split("\n\n");
      buffer = parts.pop() ?? "";

      for (const part of parts) {
        if (!part.startsWith("data: ")) continue;
        try {
          const event = JSON.parse(part.slice(6));

          if (event.type === "track") {
            setState((prev) => {
              if (prev.status !== "creating_stream") return prev;
              return {
                ...prev,
                foundTracks: [...prev.foundTracks, { track: event.track, suggestion: event.suggestion }],
              };
            });
          } else if (event.type === "done") {
            setUsedCount((c) => c + 1);
            setState((prev) => {
              if (prev.status !== "creating_stream") return prev;
              return {
                status: "done",
                playlist: event.playlist,
                tracks: prev.foundTracks,
                found: event.found,
                total: event.total,
              };
            });
          } else if (event.type === "error") {
            setState({ status: "error", message: event.message });
          }
        } catch {
          // ignore malformed events
        }
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state.status === "tracks_ready") {
      handleCreatePlaylist();
    } else {
      handleGenerate(e);
    }
  };

  const handleReset = () => {
    setMood("");
    setPlaylistName("");
    setBasePlaylistId(null);
    setState({ status: "idle" });
    setReplacementsLeft(5);
    setReplacingIndex(null);
  };

  const handleReplace = async (index: number) => {
    if (state.status !== "tracks_ready") return;
    if (replacementsLeft <= 0 || replacingIndex !== null) return;

    const trackToReplace = state.suggestions[index];
    setReplacingIndex(index);

    try {
      const res = await fetch("/api/replace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood: mood.trim(),
          energy,
          currentTracks: state.suggestions.map(s => ({ title: s.title, artist: s.artist })),
          trackToReplace: { title: trackToReplace.title, artist: trackToReplace.artist },
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Failed to get replacement");

      setState((prev) => {
        if (prev.status !== "tracks_ready") return prev;
        const updated = [...prev.suggestions];
        updated[index] = data.suggestion;
        return { ...prev, suggestions: updated };
      });
      setReplacementsLeft((n) => n - 1);
    } catch {
      // silently fail — the original track stays
    } finally {
      setReplacingIndex(null);
    }
  };

  if (state.status === "done") {
    return (
      <PlaylistSummary
        playlist={state.playlist}
        tracks={state.tracks}
        found={state.found}
        total={state.total}
        onReset={handleReset}
      />
    );
  }

  const isLoading = state.status === "generating";

  if (isAtLimit) {
    return (
      <div
        className="flex items-start gap-3 p-4"
        style={{ border: "1px solid rgba(192,57,43,0.25)", background: "rgba(192,57,43,0.06)" }}
      >
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#c0392b" }} />
        <p className="text-sm" style={{ color: "#c0a0a0" }}>
          {t("form.limitReached", { n: playlistLimit })}
        </p>
      </div>
    );
  }

  // Live streaming state — tracks appearing as Spotify resolves them
  if (state.status === "creating_stream") {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="label-tag flex items-center gap-2">
            <Loader2 className="w-3 h-3 animate-spin" />
            {state.mode === "related"
              ? t("form.fetchingRelated")
              : t("form.finding")}
          </div>
          <span className="text-xs font-mono" style={{ color: "#383838" }}>
            {state.foundTracks.length} / {state.total}
          </span>
        </div>

        {/* Progress bar */}
        <div
          className="w-full h-px overflow-hidden"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          <motion.div
            className="h-full"
            style={{ background: "#e8a020" }}
            animate={{ width: `${(state.foundTracks.length / state.total) * 100}%` }}
            transition={{ ease: "linear", duration: 0.3 }}
          />
        </div>

        {/* Live track list */}
        <div className="space-y-0 max-h-72 overflow-y-auto">
          <AnimatePresence initial={false}>
            {state.foundTracks.map(({ track }) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-3 py-2"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
              >
                {track.album.images[2]?.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={track.album.images[2].url}
                    alt=""
                    className="w-8 h-8 shrink-0 object-cover"
                    style={{ opacity: 0.85 }}
                  />
                ) : (
                  <div className="w-8 h-8 shrink-0" style={{ background: "rgba(255,255,255,0.04)" }} />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate" style={{ color: "#c8c8c8" }}>
                    {track.name}
                  </p>
                  <p className="text-xs truncate" style={{ color: "#4a4a4a" }}>
                    {track.artists[0]?.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Mood input form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Form inputs — hidden once tracks are ready */}
        {state.status !== "tracks_ready" && (
          <>
            {/* Raw big textarea */}
            <div>
              <textarea
                id="mood-input"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder={
                  topArtistNames.length > 0
                    ? t("form.placeholder.withArtist", { artist: topArtistNames[0] })
                    : t("form.placeholder.default")
                }
                rows={4}
                disabled={isLoading}
                className="w-full bg-transparent text-text-primary placeholder-text-muted resize-none focus:outline-none disabled:opacity-40 transition-opacity"
                style={{
                  fontSize: "1.1rem",
                  lineHeight: "1.75",
                  color: "var(--text-primary)",
                  borderBottom: `1px solid ${mood.length > 0 ? "rgba(232,160,32,0.5)" : "var(--border)"}`,
                  paddingBottom: "12px",
                  caretColor: "#e8a020",
                  transition: "border-color 0.3s",
                }}
              />

              {/* Example mood chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {moodExamples.map((example) => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => setMood(example)}
                    className="text-xs px-3 py-1 transition-colors"
                    style={{
                      color: "var(--text-dim)",
                      border: "1px solid var(--border)",
                      letterSpacing: "0.05em",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--text-muted)";
                      e.currentTarget.style.borderColor = "var(--border-mid)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "var(--text-dim)";
                      e.currentTarget.style.borderColor = "var(--border)";
                    }}
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            {/* Playlist picker */}
            <PlaylistPicker value={basePlaylistId} onChange={setBasePlaylistId} />

            {/* Energy slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest" style={{ color: "var(--text-dim)", letterSpacing: "0.1em" }}>
                  {t("form.energy")}
                </span>
                <span className="text-xs font-mono" style={{ color: "#555" }}>
                  {t(`form.energy.${energy}` as Parameters<typeof t>[0])}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={energy}
                onChange={(e) => {
                    const val = Number(e.target.value);
                    setEnergy(val);
                    window.dispatchEvent(new CustomEvent("energy-change", { detail: { energy: val } }));
                  }}
                disabled={isLoading}
                className="w-full h-px appearance-none cursor-pointer disabled:opacity-40"
                style={{
                  background: `linear-gradient(to right, #e8a020 0%, #e8a020 ${(energy - 1) * 25}%, ${theme === "light" ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.08)"} ${(energy - 1) * 25}%, ${theme === "light" ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.08)"} 100%)`,
                  accentColor: "#e8a020",
                }}
              />
              <div className="flex justify-between">
                {([t("form.energy.1"), "", "", "", t("form.energy.5")]).map((label, i) => (
                  <span key={i} className="text-xs" style={{ color: "#2a2a2a", fontSize: "0.6rem" }}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Tracks ready — inside the form */}
        <AnimatePresence>
          {state.status === "tracks_ready" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Track list header */}
              <div
                className="flex items-center justify-between pb-3"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div className="label-tag">
                  <Music2 className="w-3 h-3" />
                  {state.mode === "related"
                    ? `${t("form.relatedTo")} ${state.seedArtists.join(", ")}`
                    : t("form.claudesPicks")}
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="text-xs font-mono"
                    style={{ color: replacementsLeft > 0 ? "#555" : "#c0392b" }}
                    title="Track replacements remaining"
                  >
                    {replacementsLeft > 0
                      ? t(replacementsLeft === 1 ? "form.swapLeft" : "form.swapsLeft", { n: replacementsLeft })
                      : t("form.noSwapsLeft")}
                  </span>
                  <span className="text-xs" style={{ color: "#383838" }}>
                    {state.suggestions.length} {t("form.tracks")}
                  </span>
                </div>
              </div>

              {/* Track rows */}
              <div className="space-y-0">
                {state.suggestions.map((s, i) => {
                  const isThisReplacing = replacingIndex === i;
                  return (
                    <motion.div
                      key={`${s.artist}-${s.title}-${i}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.035 }}
                      className="flex items-start gap-4 py-3 group transition-colors"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                    >
                      <span
                        className="font-mono text-xs mt-0.5 w-4 shrink-0"
                        style={{ color: "#2a2a2a" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate" style={{ color: "#c8c8c8" }}>
                          {s.title}
                        </p>
                        <p className="text-xs truncate mt-0.5" style={{ color: "#4a4a4a" }}>
                          {s.artist}
                        </p>
                        {s.reason && (
                          <p
                            className="text-xs mt-1 truncate opacity-0 group-hover:opacity-100 transition-opacity"
                            style={{ color: "#e8a020", fontSize: "0.65rem", letterSpacing: "0.03em" }}
                          >
                            {s.reason}
                          </p>
                        )}
                      </div>
                      {/* Replace button */}
                      <button
                        type="button"
                        onClick={() => handleReplace(i)}
                        disabled={replacementsLeft <= 0 || replacingIndex !== null}
                        title={
                          replacementsLeft <= 0
                            ? t("form.replaceDisabled")
                            : t("form.replaceActive", { n: replacementsLeft })
                        }
                        className="shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity disabled:cursor-not-allowed"
                        style={{
                          color: replacementsLeft <= 0 ? "#333" : "#555",
                          transition: "color 0.15s, opacity 0.15s",
                        }}
                        onMouseEnter={(e) => {
                          if (replacementsLeft > 0 && replacingIndex === null)
                            e.currentTarget.style.color = "#e8a020";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = replacementsLeft <= 0 ? "#333" : "#555";
                        }}
                      >
                        {isThisReplacing ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <RotateCcw className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              {/* Playlist name field */}
              <div>
                <input
                  id="playlist-name-input"
                  type="text"
                  value={playlistName}
                  onChange={(e) => setPlaylistName(e.target.value)}
                  maxLength={100}
                  className="w-full bg-transparent text-sm focus:outline-none"
                  placeholder={t("form.playlistNamePlaceholder")}
                  style={{
                    color: "#888",
                    borderBottom: "1px solid var(--border)",
                    paddingBottom: "8px",
                    caretColor: "#e8a020",
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit */}
        <button
          type="submit"
          id="generate-playlist-btn"
          disabled={
            (state.status !== "tracks_ready" && (mood.trim().length < 3 || isLoading)) ||
            (state as { status: string }).status === "creating_stream"
          }
          className="btn-primary flex items-center gap-3 w-full justify-center"
        >
          {state.status === "generating" ? (
            <><Loader2 className="w-4 h-4 animate-spin" />{t("form.generating")}</>
          ) : state.status === "tracks_ready" ? (
            <>{t("form.saveToSpotify")}</>
          ) : (
            <>{t("form.generate")}</>
          )}
        </button>
      </form>

      {/* Error state */}
      <AnimatePresence>
        {state.status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-start gap-3 p-4"
            style={{ border: "1px solid rgba(192,57,43,0.25)", background: "rgba(192,57,43,0.06)" }}
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#c0392b" }} />
            <p className="flex-1 text-sm" style={{ color: "#c0a0a0" }}>{state.message}</p>
            <button onClick={handleReset} style={{ color: "#555" }}>
              <RefreshCw className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
