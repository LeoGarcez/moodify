import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { formatDuration } from "@/lib/utils";
import type { SpotifyTrack, ClaudeTrackSuggestion } from "@/types/spotify";

interface TrackCardProps {
  track: SpotifyTrack;
  suggestion: ClaudeTrackSuggestion;
  index: number;
}

export function TrackCard({ track, suggestion, index }: TrackCardProps) {
  const albumArt = track.album.images?.[0]?.url;
  const artistNames = track.artists.map((a) => a.name).join(", ");

  return (
    <div className="glass-hover rounded-xl p-3 flex items-center gap-3 group">
      {/* Track number */}
      <span className="text-text-muted text-sm w-5 text-center shrink-0 font-mono">
        {index + 1}
      </span>

      {/* Album art */}
      {albumArt ? (
        <Image
          src={albumArt}
          alt={track.album.name}
          width={48}
          height={48}
          className="rounded-lg shrink-0"
        />
      ) : (
        <div className="w-12 h-12 rounded-lg bg-background-card shrink-0" />
      )}

      {/* Track info */}
      <div className="flex-1 min-w-0">
        <p className="text-text-primary font-medium text-sm truncate">{track.name}</p>
        <p className="text-text-muted text-xs truncate">{artistNames}</p>
        <p className="text-accent-green text-xs mt-0.5 truncate opacity-80">
          {suggestion.reason}
        </p>
      </div>

      {/* Duration + link */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-text-muted text-xs font-mono">
          {formatDuration(track.duration_ms)}
        </span>
        <a
          href={track.external_urls.spotify}
          target="_blank"
          rel="noopener noreferrer"
          className="opacity-0 group-hover:opacity-100 transition-opacity text-text-muted hover:text-accent-green"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
