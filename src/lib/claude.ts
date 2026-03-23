import Anthropic from "@anthropic-ai/sdk";
import type { ClaudeTrackSuggestion } from "@/types/spotify";
import type { MusicProfile } from "./spotify";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
  maxRetries: 3,
});

const SYSTEM_PROMPT = `You are a world-class Spotify playlist curator.

GOAL:
Generate EXACTLY 50 high-quality songs for a playlist.

OUTPUT:
Return ONLY a raw JSON array. No markdown, no explanations.

Each item:
- "title": string — the canonical Spotify title, nothing else
- "artist": string — the primary artist exactly as listed on Spotify
- "reason": string — max 10 words

SPOTIFY EXISTENCE — CRITICAL:
Every song MUST exist on Spotify. Before including a track, ask yourself:
"Am I certain this song exists on Spotify under this exact title and artist?"
If there is any doubt, pick a different song you are certain about.

TITLE FORMAT RULES:
- Use the clean, canonical release title only
- NO suffixes: no "- Remastered", "- Live at...", "- Radio Edit", "- feat. X"
- NO parentheticals unless part of the official title (e.g. "U Can't Touch This" not "U Can't Touch This (Official)")
- Use the most well-known release name, not compilations or bonus versions

COMMON HALLUCINATION TRAPS TO AVOID:
- Do not invent song titles that sound plausible but may not exist
- Do not confuse two artists with similar names
- Do not suggest deep cuts you are uncertain about — replace with a confirmed track from the same artist
- Do not suggest songs only released in specific regions unavailable globally

DISTRIBUTION:
- 50% recognizable hits (high confidence they exist)
- 40% lesser-known but confirmed tracks
- 10% deep cuts you are fully certain about

DIVERSITY:
- At least 2 genres
- At least 3 decades
- Non-English tracks welcome if you are certain they are on Spotify

CURATION:
- Cohesive flow, playlist-worthy, non-random
- No duplicates

Return ONLY the JSON array. Exactly 50 items.`;

const MOCK_SUGGESTIONS: ClaudeTrackSuggestion[] = [
  { title: "Toxic", artist: "Britney Spears", reason: "Iconic 2000s pop energy, instantly addictive hook" },
  { title: "Crazy In Love", artist: "Beyoncé", reason: "Explosive 2000s pop-R&B that defined the decade" },
  { title: "Since U Been Gone", artist: "Kelly Clarkson", reason: "Anthemic 2000s pop-rock with unstoppable chorus" },
  { title: "Yeah!", artist: "Usher", reason: "Infectious 2000s club pop everyone knows" },
  { title: "Beautiful Day", artist: "U2", reason: "Uplifting early 2000s rock anthem" },
  { title: "Lose Yourself", artist: "Eminem", reason: "Defining 2000s hip-hop crossover hit" },
  { title: "Complicated", artist: "Avril Lavigne", reason: "Quintessential early 2000s pop-rock attitude" },
  { title: "Baby One More Time", artist: "Britney Spears", reason: "Late 90s/2000s pop that shaped a generation" },
  { title: "In Da Club", artist: "50 Cent", reason: "2003 hip-hop pop crossover classic" },
  { title: "Hey Ya!", artist: "OutKast", reason: "Genre-blending 2000s pop gem, pure fun" },
  { title: "Mr. Brightside", artist: "The Killers", reason: "Irresistible 2000s indie-pop anthem" },
  { title: "Numb", artist: "Linkin Park", reason: "2000s alternative rock that crossed into pop" },
  { title: "Temperature", artist: "Sean Paul", reason: "2006 dancehall-pop smash everyone danced to" },
  { title: "Irreplaceable", artist: "Beyoncé", reason: "2006 pop powerhouse with perfect attitude" },
  { title: "Umbrella", artist: "Rihanna", reason: "2007 pop phenomenon that dominated the decade" },
  { title: "Beautiful", artist: "Christina Aguilera", reason: "Emotional 2002 pop ballad with staying power" },
  { title: "Take Me Out", artist: "Franz Ferdinand", reason: "Infectious 2004 indie-pop dance track" },
  { title: "1 Thing", artist: "Amerie", reason: "Criminally underrated 2005 R&B pop banger" },
  { title: "Hips Don't Lie", artist: "Shakira", reason: "2006 global pop hit with irresistible rhythm" },
  { title: "Milkshake", artist: "Kelis", reason: "2003 quirky pop-R&B classic of the decade" },
];

function buildProfileContext(profile: MusicProfile): string {
  const lines: string[] = ["USER TASTE PROFILE — use as soft context, not hard constraints:"];

  if (profile.topGenres?.length) {
    lines.push(`Core genres: ${profile.topGenres.slice(0, 8).join(", ")}`);
  }

  if (profile.topArtists?.length) {
    const top = profile.topArtists.slice(0, 12);
    lines.push("Key artists: " + top.map(a => a.name).join(", "));
  }

  if (profile.representativeTracks?.length) {
    lines.push(
      "Sample tracks from their library: " +
        profile.representativeTracks.map(t => `"${t.name}" — ${t.artist}`).join(", ")
    );
  }

  lines.push(
    "→ Bias recommendations toward this musical DNA: similar tempo, mood, and production style.",
    "→ Discover artists with a SIMILAR sound — not necessarily the same artists.",
    "→ Do NOT recommend tracks already listed above."
  );

  return lines.join("\n");
}

export async function generateReplacementTrack(
  mood: string,
  currentTracks: Array<{ title: string; artist: string }>,
  trackToReplace: { title: string; artist: string },
  energy?: number,
): Promise<ClaudeTrackSuggestion> {
  const excluded = currentTracks.map(t => `"${t.title}" by ${t.artist}`).join(", ");
  const energyLine = energy != null && ENERGY_LABELS[energy]
    ? ` Energy: ${ENERGY_LABELS[energy]}`
    : "";

  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 200,
    messages: [
      {
        role: "user",
        content: `Suggest 1 replacement track for a playlist.
Mood: ${mood}${energyLine}
Track being replaced: "${trackToReplace.title}" by ${trackToReplace.artist}
Already in playlist (do NOT suggest any of these): ${excluded}

Return ONLY a JSON object: {"title":"...","artist":"...","reason":"..."}
The track MUST exist on Spotify. Use the clean canonical title.`,
      },
    ],
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "{}";
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error("No JSON object found in replacement response");
  const parsed = JSON.parse(match[0]) as ClaudeTrackSuggestion;
  if (!parsed.title || !parsed.artist) throw new Error("Invalid replacement track format");
  return parsed;
}

export async function detectPlaylistMode(
  mood: string
): Promise<{ mode: "ai" | "related"; artists: string[] }> {
  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 120,
    messages: [
      {
        role: "user",
        content: `Does this music prompt explicitly mention specific musical artist names?
If yes: {"mode":"related","artists":["Artist1","Artist2"]} (max 3 artists)
If no: {"mode":"ai","artists":[]}
Only extract artists the user explicitly names. Return ONLY JSON.
Prompt: "${mood}"`,
      },
    ],
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "{}";
  try {
    const parsed = JSON.parse(text.match(/\{[\s\S]*\}/)?.[0] ?? "{}");
    return {
      mode: parsed.mode === "related" ? "related" : "ai",
      artists: Array.isArray(parsed.artists) ? parsed.artists.slice(0, 3) : [],
    };
  } catch {
    return { mode: "ai", artists: [] };
  }
}

const ENERGY_LABELS: Record<number, string> = {
  1: "Very calm and ambient — target 60–80 BPM. Downtempo, gentle, minimal.",
  2: "Relaxed and low-energy — target 80–100 BPM. Lo-fi, chill, laid-back.",
  3: "Balanced energy — target 100–120 BPM. Neither too calm nor too intense.",
  4: "High energy — target 120–140 BPM. Upbeat, driving, danceable.",
  5: "Intense and hard-hitting — target 140+ BPM. High-octane, pumped, hard.",
};

export async function generatePlaylistSuggestions(
  mood: string,
  musicProfile?: MusicProfile,
  energy?: number,
  lang?: string,
): Promise<ClaudeTrackSuggestion[]> {
  const energyLine = energy != null && ENERGY_LABELS[energy]
    ? `\nENERGY LEVEL: ${ENERGY_LABELS[energy]}`
    : "";

  const langLine = lang && lang !== "en"
    ? `\nWrite the "reason" field in ${lang === "pt" ? "Brazilian Portuguese" : lang === "es" ? "Spanish" : "English"}.`
    : "";
  const basePrompt = `Create a playlist for this mood/vibe: ${mood}${energyLine}${langLine}`;
  const userMessage = musicProfile
    ? `${basePrompt}\n\n${buildProfileContext(musicProfile)}`
    : basePrompt;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4000,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: "Create a playlist for this mood/vibe: late night drive, nostalgic and melancholic",
      },
      {
        role: "assistant",
        content: JSON.stringify([
          { title: "Drive", artist: "The Cars", reason: "Synth-pop classic with perfect late-night energy" },
          { title: "Running Up That Hill", artist: "Kate Bush", reason: "Ethereal, emotionally haunting art-pop gem" },
          { title: "In Your Eyes", artist: "Peter Gabriel", reason: "Nostalgic cinematic rock, deeply emotional" },
          { title: "The Night We Met", artist: "Lord Huron", reason: "Melancholic indie-folk tailor-made for reflection" },
          { title: "A Case of You", artist: "Joni Mitchell", reason: "Intimate confessional folk, timeless longing" },
        ]),
      },
      { role: "user", content: userMessage },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Unexpected response type from Claude");

  const raw = content.text.trim();
  const match = raw.match(/\[[\s\S]*\]/);
  if (!match) throw new Error("No JSON array found in Claude response");

  let suggestions = JSON.parse(match[0]) as ClaudeTrackSuggestion[];

  if (!Array.isArray(suggestions) || suggestions.length === 0) {
    throw new Error("Invalid suggestions format from Claude");
  }

  const unique = new Map<string, ClaudeTrackSuggestion>();
  suggestions.forEach(s => {
    const key = `${s.title.toLowerCase()}-${s.artist.toLowerCase()}`;
    if (!unique.has(key)) unique.set(key, s);
  });

  return Array.from(unique.values()).slice(0, 50);
}