import { NextResponse } from "next/server";
import { auth } from "../../../../auth";
import { detectPlaylistMode, generatePlaylistSuggestions } from "@/lib/claude";
import {
  getPlaylistMusicProfile,
  getUserTopProfile,
  buildRelatedArtistsPlaylist,
  type MusicProfile,
} from "@/lib/spotify";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const mood = body?.mood?.trim();
  const basePlaylistId: string | undefined = body?.basePlaylistId;
  const energy: number | undefined = body?.energy;
  const baselineArtists: string[] = body?.baselineArtists ?? [];
  const baselineGenres: string[] = body?.baselineGenres ?? [];
  const lang: string | undefined = body?.lang;

  if (!mood || mood.length < 3) {
    return NextResponse.json(
      { error: "Please provide a mood description (at least 3 characters)" },
      { status: 400 }
    );
  }

  const accessToken = session.accessToken;

  // Detect mode in parallel with profile fetch
  const [detected, musicProfile] = await Promise.all([
    detectPlaylistMode(mood),
    (async (): Promise<MusicProfile | undefined> => {
      if (!basePlaylistId) return undefined;
      if (basePlaylistId.startsWith("top:")) {
        const timeRange = basePlaylistId.replace("top:", "") as
          | "short_term"
          | "medium_term"
          | "long_term";
        return getUserTopProfile(timeRange, accessToken);
      }
      return getPlaylistMusicProfile(basePlaylistId, accessToken);
    })(),
  ]);

  // Related Artists mode
  if (detected.mode === "related" && detected.artists.length > 0) {
    const { suggestions, resolvedSeeds } = await buildRelatedArtistsPlaylist(
      detected.artists,
      accessToken,
      energy
    );

    if (suggestions.length >= 40) {
      return NextResponse.json({ suggestions, mode: "related", seedArtists: resolvedSeeds });
    }
    // Fall through to AI mode if Related Artists returns nothing
  }

  // AI Curated mode (default)
  // If no explicit profile selected, build a lightweight baseline from the user's top data
  const effectiveProfile = musicProfile ?? (
    baselineArtists.length > 0 || baselineGenres.length > 0
      ? {
          topArtists: baselineArtists.map((name, i) => ({ name, count: 10 - i })),
          representativeTracks: [],
          topGenres: baselineGenres,
        }
      : undefined
  );

  const suggestions = await generatePlaylistSuggestions(mood, effectiveProfile, energy, lang);
  return NextResponse.json({ suggestions, mode: "ai", seedArtists: [] });
}
