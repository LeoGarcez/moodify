import type { ClaudeTrackSuggestion, SpotifyPlaylist, SpotifyTrack, SpotifyUser } from "@/types/spotify";

const SPOTIFY_BASE = "https://api.spotify.com/v1";

async function spotifyFetch<T>(
  endpoint: string,
  accessToken: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${SPOTIFY_BASE}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    console.error(`[spotify] ${res.status} on ${endpoint}:`, JSON.stringify(error));
    throw new Error(
      `Spotify API error ${res.status}: ${error.error?.message ?? error.message}`
    );
  }

  return res.json();
}

export async function getSpotifyUser(accessToken: string): Promise<SpotifyUser> {
  return spotifyFetch<SpotifyUser>("/me", accessToken);
}

export async function getUserPlaylists(
  accessToken: string
): Promise<Array<{ id: string; name: string; images: Array<{ url: string }> }>> {
  const data = await spotifyFetch<{
    items: Array<{ id: string; name: string; images: Array<{ url: string }> }>;
  }>("/me/playlists?limit=50", accessToken);
  return data.items;
}

export type MusicProfile = {
  topArtists: Array<{ name: string; count: number }>;
  representativeTracks: Array<{ name: string; artist: string }>;
  topGenres?: string[];
};

type RawItem = {
  track?: { name: string; artists: Array<{ id: string; name: string }> } | null;
  item?: { name: string; artists: Array<{ id: string; name: string }> } | null;
};

async function fetchAllPlaylistTracks(
  playlistId: string,
  accessToken: string
): Promise<Array<{ name: string; artists: Array<{ id: string; name: string }> }>> {
  const baseEndpoint =
    playlistId === "liked" ? "/me/tracks" : `/playlists/${playlistId}/items`;

  // First page to get total
  const first = await spotifyFetch<{ items: RawItem[]; total: number }>(
    `${baseEndpoint}?limit=50&offset=0`,
    accessToken
  );

  const extractTracks = (items: RawItem[]) =>
    items
      .map((i) => i.item ?? i.track)
      .filter(Boolean) as Array<{ name: string; artists: Array<{ id: string; name: string }> }>;

  const allTracks = extractTracks(first.items);
  const remaining = first.total - 50;
  if (remaining <= 0) return allTracks;

  // Fetch all remaining pages in parallel
  const offsets = Array.from(
    { length: Math.ceil(remaining / 50) },
    (_, i) => 50 + i * 50
  );

  const pages = await Promise.all(
    offsets.map((offset) =>
      spotifyFetch<{ items: RawItem[] }>(
        `${baseEndpoint}?limit=50&offset=${offset}`,
        accessToken
      )
    )
  );

  for (const page of pages) {
    allTracks.push(...extractTracks(page.items));
  }

  return allTracks;
}

export async function getPlaylistMusicProfile(
  playlistId: string,
  accessToken: string
): Promise<MusicProfile> {
  // 1. Fetch up to 500 tracks
  const tracks = await fetchAllPlaylistTracks(playlistId, accessToken);

  // 2. Count artist frequency
  const artistFreq = new Map<string, { name: string; count: number }>();
  for (const track of tracks) {
    const a = track.artists[0];
    if (!a) continue;
    const prev = artistFreq.get(a.id);
    artistFreq.set(a.id, { name: a.name, count: (prev?.count ?? 0) + 1 });
  }

  // 3. Build top artists list sorted by frequency
  const topArtistsRaw = Array.from(artistFreq.entries())
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 100);

  // 4. Build top artists list
  const topArtists = topArtistsRaw.map(([, { name, count }]) => ({ name, count }));

  // 5. Fetch genres for top 5 artists (individual calls, not deprecated batch)
  const top5Ids = topArtistsRaw.slice(0, 5).map(([id]) => id);
  const artistObjects = await Promise.all(
    top5Ids.map((id) =>
      spotifyFetch<{ genres: string[] }>(`/artists/${id}`, accessToken).catch(() => null)
    )
  );
  const genreCount = new Map<string, number>();
  for (const a of artistObjects) {
    if (!a) continue;
    for (const g of a.genres ?? []) {
      genreCount.set(g, (genreCount.get(g) ?? 0) + 1);
    }
  }
  const topGenres = Array.from(genreCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([g]) => g);

  // 6. Pick up to 3 tracks per top artist (max 20 total)
  const topArtistIds = new Set(top5Ids);
  const countPerArtist = new Map<string, number>();
  const representativeTracks: Array<{ name: string; artist: string }> = [];
  for (const t of tracks) {
    const aid = t.artists[0]?.id;
    if (!aid || !topArtistIds.has(aid)) continue;
    const c = countPerArtist.get(aid) ?? 0;
    if (c >= 3) continue;
    representativeTracks.push({ name: t.name, artist: t.artists[0].name });
    countPerArtist.set(aid, c + 1);
    if (representativeTracks.length >= 20) break;
  }

  return { topArtists, representativeTracks, topGenres };
}

export async function getUserTopProfile(
  timeRange: "short_term" | "medium_term" | "long_term",
  accessToken: string
): Promise<MusicProfile> {
  const data = await spotifyFetch<{
    items: Array<{ id: string; name: string; genres: string[] }>;
  }>(`/me/top/artists?limit=50&time_range=${timeRange}`, accessToken);

  const topArtists = data.items.map((a, i) => ({
    name: a.name,
    count: 50 - i, // rank-based weight
  }));

  // Aggregate genres from top artists response (included natively, not deprecated here)
  const genreCount = new Map<string, number>();
  for (let i = 0; i < data.items.length; i++) {
    const weight = 50 - i;
    for (const genre of data.items[i].genres ?? []) {
      genreCount.set(genre, (genreCount.get(genre) ?? 0) + weight);
    }
  }
  const topGenres = Array.from(genreCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([g]) => g);

  return { topArtists, representativeTracks: [], topGenres };
}

const POPULARITY_FLOOR = 30;

function normalizeStr(s: string): string {
  return s.toLowerCase().replace(/[^\w\s]/g, "").trim();
}

function fuzzyMatch(candidate: SpotifyTrack, suggestion: ClaudeTrackSuggestion): boolean {
  const trackName = normalizeStr(candidate.name);
  const artistName = normalizeStr(candidate.artists[0]?.name ?? "");
  const sugTitle = normalizeStr(suggestion.title);
  const sugArtist = normalizeStr(suggestion.artist);
  const titleMatch = trackName.includes(sugTitle) || sugTitle.includes(trackName);
  const artistMatch = artistName.includes(sugArtist) || sugArtist.includes(artistName);
  return titleMatch && artistMatch;
}

function pickBest(candidates: SpotifyTrack[], suggestion: ClaudeTrackSuggestion): SpotifyTrack | null {
  if (candidates.length === 0) return null;
  // Prefer candidates above the popularity floor
  const aboveFloor = candidates.filter((t) => t.popularity >= POPULARITY_FLOOR);
  const pool = aboveFloor.length > 0 ? aboveFloor : candidates;
  // Among the pool, prefer fuzzy matches; fallback to highest popularity
  const matches = pool.filter((t) => fuzzyMatch(t, suggestion));
  const ranked = matches.length > 0 ? matches : pool;
  return ranked.reduce((best, t) => (t.popularity > best.popularity ? t : best), ranked[0]);
}

export async function getTrackById(
  uri: string,
  accessToken: string
): Promise<SpotifyTrack | null> {
  // uri format: "spotify:track:TRACK_ID"
  const id = uri.split(":")[2];
  if (!id) return null;
  return spotifyFetch<SpotifyTrack>(`/tracks/${id}`, accessToken).catch(() => null);
}

export async function searchTrack(
  suggestion: ClaudeTrackSuggestion,
  accessToken: string
): Promise<SpotifyTrack | null> {
  // Try strict field search first (more candidates for better selection)
  const strict = encodeURIComponent(
    `track:${suggestion.title} artist:${suggestion.artist}`
  );
  const strictResult = await spotifyFetch<{ tracks: { items: SpotifyTrack[] } }>(
    `/search?q=${strict}&type=track&limit=10`,
    accessToken
  );
  const strictPick = pickBest(strictResult.tracks.items, suggestion);
  if (strictPick) return strictPick;

  // Fallback: plain text search
  const loose = encodeURIComponent(`${suggestion.title} ${suggestion.artist}`);
  const looseResult = await spotifyFetch<{ tracks: { items: SpotifyTrack[] } }>(
    `/search?q=${loose}&type=track&limit=10`,
    accessToken
  );
  return pickBest(looseResult.tracks.items, suggestion);
}

export async function searchTracks(
  suggestions: ClaudeTrackSuggestion[],
  accessToken: string
): Promise<Array<{ track: SpotifyTrack | null; suggestion: ClaudeTrackSuggestion }>> {
  const results = await Promise.all(
    suggestions.map(async (suggestion) => ({
      track: await searchTrack(suggestion, accessToken),
      suggestion,
    }))
  );
  return results;
}

// ─── Related Artists mode ────────────────────────────────────────────────────

interface SpotifyArtist {
  id: string;
  name: string;
  popularity: number;
  genres: string[];
}

async function searchArtist(name: string, accessToken: string): Promise<SpotifyArtist | null> {
  const q = encodeURIComponent(name);
  const result = await spotifyFetch<{ artists: { items: SpotifyArtist[] } }>(
    `/search?q=${q}&type=artist&limit=1`,
    accessToken
  );
  return result.artists.items[0] ?? null;
}

async function getRelatedArtists(artistId: string, accessToken: string): Promise<SpotifyArtist[]> {
  const result = await spotifyFetch<{ artists: SpotifyArtist[] }>(
    `/artists/${artistId}/related-artists`,
    accessToken
  );
  return result.artists;
}

async function getArtistTopTracks(artistId: string, accessToken: string): Promise<SpotifyTrack[]> {
  const result = await spotifyFetch<{ tracks: SpotifyTrack[] }>(
    `/artists/${artistId}/top-tracks?market=from_token`,
    accessToken
  );
  return result.tracks;
}

export async function buildRelatedArtistsPlaylist(
  seedArtistNames: string[],
  accessToken: string,
  energy = 3
): Promise<{ suggestions: ClaudeTrackSuggestion[]; resolvedSeeds: string[] }> {
  // 1. Resolve seed artists on Spotify
  const seedArtists = (
    await Promise.all(seedArtistNames.slice(0, 3).map((n) => searchArtist(n, accessToken)))
  ).filter(Boolean) as SpotifyArtist[];

  if (seedArtists.length === 0) return { suggestions: [], resolvedSeeds: [] };

  // 2. Get related artists for each seed in parallel
  const relatedArrays = await Promise.all(
    seedArtists.map((a) => getRelatedArtists(a.id, accessToken).catch(() => [] as SpotifyArtist[]))
  );

  // 3. Combine seeds + related, deduplicate by ID
  const allArtistsMap = new Map<string, SpotifyArtist>();
  for (const a of seedArtists) allArtistsMap.set(a.id, a);
  for (const arr of relatedArrays) {
    for (const a of arr) {
      if (!allArtistsMap.has(a.id)) allArtistsMap.set(a.id, a);
    }
  }

  // 4. Sort by popularity according to energy level
  const sorted = Array.from(allArtistsMap.values()).sort((a, b) => {
    if (energy <= 2) return a.popularity - b.popularity; // prefer obscure
    if (energy >= 4) return b.popularity - a.popularity; // prefer popular
    return b.popularity - a.popularity; // balanced: still prefer quality
  });

  const selectedArtists = sorted.slice(0, 30);

  // 5. Fetch top tracks for all selected artists in parallel
  const trackArrays = await Promise.all(
    selectedArtists.map((a) =>
      getArtistTopTracks(a.id, accessToken).catch(() => [] as SpotifyTrack[])
    )
  );

  // 6. Build suggestion list — 2-3 tracks per artist, ~50 total
  const seenIds = new Set<string>();
  const suggestions: ClaudeTrackSuggestion[] = [];
  const tracksPerArtist = Math.max(2, Math.ceil(50 / selectedArtists.length));
  const seedNames = seedArtists.map((s) => s.name);

  for (let i = 0; i < selectedArtists.length; i++) {
    const artist = selectedArtists[i];
    const tracks = [...trackArrays[i]].sort((a, b) =>
      energy <= 2 ? a.popularity - b.popularity : b.popularity - a.popularity
    );

    let added = 0;
    for (const track of tracks) {
      if (seenIds.has(track.id)) continue;
      seenIds.add(track.id);

      const isSeed = seedArtists.some((s) => s.id === artist.id);
      suggestions.push({
        title: track.name,
        artist: track.artists[0]?.name ?? artist.name,
        reason: isSeed
          ? `Seed artist · ${artist.name}`
          : `Related to ${seedNames.join(", ")}`,
        spotifyUri: track.uri,
      });

      added++;
      if (added >= tracksPerArtist) break;
    }

    if (suggestions.length >= 50) break;
  }

  return { suggestions, resolvedSeeds: seedNames };
}

// ─────────────────────────────────────────────────────────────────────────────

export async function createPlaylist(
  _userId: string,
  name: string,
  description: string,
  accessToken: string
): Promise<SpotifyPlaylist> {
  return spotifyFetch<SpotifyPlaylist>(`/me/playlists`, accessToken, {
    method: "POST",
    body: JSON.stringify({
      name,
      description,
      public: false,
    }),
  });
}

export async function addTracksToPlaylist(
  playlistId: string,
  trackUris: string[],
  accessToken: string
): Promise<void> {
  // Spotify allows max 100 tracks per request
  const chunks = [];
  for (let i = 0; i < trackUris.length; i += 100) {
    chunks.push(trackUris.slice(i, i + 100));
  }

  for (const chunk of chunks) {
    await spotifyFetch(`/playlists/${playlistId}/items`, accessToken, {
      method: "POST",
      body: JSON.stringify({ uris: chunk }),
    });
  }
}
