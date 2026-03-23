"use client";

import { motion } from "framer-motion";
import { TrackCard } from "./track-card";
import type { SpotifyTrack, ClaudeTrackSuggestion } from "@/types/spotify";

interface TrackListProps {
  tracks: Array<{ track: SpotifyTrack; suggestion: ClaudeTrackSuggestion }>;
}

export function TrackList({ tracks }: TrackListProps) {
  return (
    <div className="space-y-2">
      {tracks.map(({ track, suggestion }, index) => (
        <motion.div
          key={track.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.04, duration: 0.3 }}
        >
          <TrackCard track={track} suggestion={suggestion} index={index} />
        </motion.div>
      ))}
    </div>
  );
}
