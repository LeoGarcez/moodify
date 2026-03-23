import { supabase } from "./supabase";

const PLAYLIST_LIMIT = 2;

export async function getUserPlaylistCount(spotifyUserId: string): Promise<number> {
  const { count, error } = await supabase
    .from("playlist_events")
    .select("*", { count: "exact", head: true })
    .eq("spotify_user_id", spotifyUserId);

  if (error) {
    console.error("[db] getUserPlaylistCount error:", error.message);
    return 0;
  }

  return count ?? 0;
}

export async function isAtPlaylistLimit(spotifyUserId: string): Promise<boolean> {
  const count = await getUserPlaylistCount(spotifyUserId);
  return count >= PLAYLIST_LIMIT;
}

export async function recordPlaylistEvent(event: {
  spotifyUserId: string;
  spotifyEmail: string | null;
  displayName: string | null;
  prompt: string;
  playlistId: string;
  playlistName: string;
  tracksFound: number;
  tracksTotal: number;
}): Promise<void> {
  const { error } = await supabase.from("playlist_events").insert({
    spotify_user_id: event.spotifyUserId,
    spotify_email: event.spotifyEmail,
    display_name: event.displayName,
    prompt: event.prompt,
    playlist_id: event.playlistId,
    playlist_name: event.playlistName,
    tracks_found: event.tracksFound,
    tracks_total: event.tracksTotal,
  });

  if (error) {
    console.error("[db] recordPlaylistEvent error:", error.message);
  }
}
