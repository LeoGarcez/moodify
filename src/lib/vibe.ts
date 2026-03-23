/**
 * Maps Spotify genre strings to a cinematic visual "vibe".
 * Each vibe drives the animated canvas background on the dashboard.
 */

export type VibeStyle =
  | "electronic"  // EDM, techno, house — pulsing electric blues/cyans
  | "hiphop"      // trap, rap, drill — urban dark amber/gold smoke
  | "indie"       // indie, lo-fi, shoegaze — warm sunset blurs
  | "rock"        // rock, metal, punk — red/orange aggressive streaks
  | "jazz"        // jazz, blues, soul — midnight navy, slow drift
  | "rnb"         // r&b, neo-soul — deep purples, silky gradients
  | "pop"         // pop, dance-pop — playful multi-color burst
  | "classical"   // classical, orchestral — minimal cream/ivory
  | "folk"        // folk, acoustic, country — earthy warm brown/gold
  | "latin"       // latin, reggaeton, bossa — vibrant warm oranges
  | "default";    // fallback — cinematic amber (same as landing page)

export interface VibeConfig {
  style: VibeStyle;
  label: string;
  /** HSL hue of primary blob */
  hue1: number;
  /** HSL hue of secondary blob */
  hue2: number;
  /** HSL hue of accent blob */
  hue3: number;
  /** Saturation of blobs (0-100) */
  saturation: number;
  /** Lightness of blobs (0-100) */
  lightness: number;
  /** Base opacity of blobs (0-1) */
  opacity: number;
  /** How fast blobs drift (pixels per frame, fractional) */
  speed: number;
  /** How fast blobs morph */
  morphSpeed: number;
  /** Number of blobs to render */
  blobCount: number;
  /** Particle streaks on top of blobs? */
  particles: boolean;
  /** Particle hue */
  particleHue: number;
}

// ── Keyword → vibe mapping ────────────────────────────────────────────────────
const GENRE_RULES: Array<{ keywords: string[]; style: VibeStyle }> = [
  // Electronic family
  {
    keywords: ["electronic", "edm", "techno", "house", "trance", "dubstep",
      "drum and bass", "dnb", "ambient electronic", "synth", "electro",
      "chillwave", "vapor", "future bass", "garage", "uk garage", "bass"],
    style: "electronic",
  },
  // Hip-hop family
  {
    keywords: ["hip hop", "hip-hop", "rap", "trap", "drill", "grime", "boom bap",
      "cloud rap", "mumble", "phonk", "crunk", "southern hip"],
    style: "hiphop",
  },
  // Indie family
  {
    keywords: ["indie", "lo-fi", "lo fi", "shoegaze", "dream pop", "bedroom pop",
      "indie pop", "indie rock", "alternative", "emo", "post-punk", "math rock",
      "slowcore", "chillhop"],
    style: "indie",
  },
  // Rock / Metal
  {
    keywords: ["rock", "metal", "punk", "hardcore", "grunge", "heavy", "death metal",
      "black metal", "post-rock", "stoner", "prog rock", "classic rock"],
    style: "rock",
  },
  // Jazz / Blues
  {
    keywords: ["jazz", "blues", "swing", "bebop", "soul jazz", "bossa nova",
      "samba", "blues rock", "smooth jazz"],
    style: "jazz",
  },
  // R&B / Soul
  {
    keywords: ["r&b", "rnb", "soul", "neo soul", "funk", "motown", "gospel",
      "quiet storm", "new jack swing"],
    style: "rnb",
  },
  // Pop
  {
    keywords: ["pop", "dance pop", "electropop", "synth-pop", "teen pop", "k-pop",
      "j-pop", "bubblegum", "adult contemporary"],
    style: "pop",
  },
  // Classical
  {
    keywords: ["classical", "orchestral", "opera", "chamber", "baroque", "romantic",
      "contemporary classical", "neo-classical", "piano"],
    style: "classical",
  },
  // Folk / Country
  {
    keywords: ["folk", "acoustic", "country", "bluegrass", "americana", "singer-songwriter",
      "celtic", "folk pop", "roots"],
    style: "folk",
  },
  // Latin
  {
    keywords: ["latin", "reggaeton", "salsa", "cumbia", "bachata", "reggae",
      "ska", "afrobeat", "tropical", "merengue", "latin pop"],
    style: "latin",
  },
];

const VIBE_CONFIGS: Record<VibeStyle, VibeConfig> = {
  electronic: {
    style: "electronic",
    label: "Electronic",
    hue1: 195, hue2: 220, hue3: 175,
    saturation: 85, lightness: 45,
    opacity: 0.14,
    speed: 0.45, morphSpeed: 0.012,
    blobCount: 3,
    particles: false, particleHue: 195,
  },
  hiphop: {
    style: "hiphop",
    label: "Hip-Hop",
    hue1: 38, hue2: 28, hue3: 50,
    saturation: 65, lightness: 38,
    opacity: 0.12,
    speed: 0.28, morphSpeed: 0.008,
    blobCount: 3,
    particles: false, particleHue: 40,
  },
  indie: {
    style: "indie",
    label: "Indie",
    hue1: 25, hue2: 340, hue3: 55,
    saturation: 55, lightness: 48,
    opacity: 0.11,
    speed: 0.18, morphSpeed: 0.006,
    blobCount: 3,
    particles: false, particleHue: 30,
  },
  rock: {
    style: "rock",
    label: "Rock",
    hue1: 0, hue2: 20, hue3: 355,
    saturation: 80, lightness: 36,
    opacity: 0.13,
    speed: 0.5, morphSpeed: 0.015,
    blobCount: 3,
    particles: false, particleHue: 10,
  },
  jazz: {
    style: "jazz",
    label: "Jazz",
    hue1: 220, hue2: 240, hue3: 38,
    saturation: 45, lightness: 35,
    opacity: 0.11,
    speed: 0.14, morphSpeed: 0.005,
    blobCount: 2,
    particles: false, particleHue: 220,
  },
  rnb: {
    style: "rnb",
    label: "R&B",
    hue1: 270, hue2: 290, hue3: 310,
    saturation: 60, lightness: 36,
    opacity: 0.12,
    speed: 0.22, morphSpeed: 0.007,
    blobCount: 3,
    particles: false, particleHue: 280,
  },
  pop: {
    style: "pop",
    label: "Pop",
    hue1: 320, hue2: 190, hue3: 60,
    saturation: 75, lightness: 50,
    opacity: 0.12,
    speed: 0.38, morphSpeed: 0.011,
    blobCount: 3,
    particles: false, particleHue: 320,
  },
  classical: {
    style: "classical",
    label: "Classical",
    hue1: 45, hue2: 38, hue3: 50,
    saturation: 18, lightness: 50,
    opacity: 0.09,
    speed: 0.1, morphSpeed: 0.003,
    blobCount: 2,
    particles: false, particleHue: 45,
  },
  folk: {
    style: "folk",
    label: "Folk",
    hue1: 35, hue2: 22, hue3: 48,
    saturation: 50, lightness: 40,
    opacity: 0.11,
    speed: 0.15, morphSpeed: 0.005,
    blobCount: 2,
    particles: false, particleHue: 35,
  },
  latin: {
    style: "latin",
    label: "Latin",
    hue1: 18, hue2: 40, hue3: 355,
    saturation: 80, lightness: 45,
    opacity: 0.13,
    speed: 0.4, morphSpeed: 0.013,
    blobCount: 3,
    particles: false, particleHue: 30,
  },
  default: {
    style: "default",
    label: "Cinematic",
    hue1: 38, hue2: 30, hue3: 0,
    saturation: 55, lightness: 36,
    opacity: 0.10,
    speed: 0.16, morphSpeed: 0.005,
    blobCount: 2,
    particles: false, particleHue: 38,
  },
};

/**
 * Given a list of Spotify genre strings, return the best matching VibeConfig.
 * Scoring: each genre keyword match adds weight to a vibe.
 */
export function detectVibe(genres: string[]): VibeConfig {
  if (!genres || genres.length === 0) return VIBE_CONFIGS.default;

  const scores: Partial<Record<VibeStyle, number>> = {};

  for (const genre of genres) {
    const lower = genre.toLowerCase();
    for (const rule of GENRE_RULES) {
      for (const kw of rule.keywords) {
        if (lower.includes(kw)) {
          scores[rule.style] = (scores[rule.style] ?? 0) + 1;
        }
      }
    }
  }

  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  if (!best) return VIBE_CONFIGS.default;

  return VIBE_CONFIGS[best[0] as VibeStyle] ?? VIBE_CONFIGS.default;
}
