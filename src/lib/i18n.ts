export type Lang = "en" | "pt" | "es";

export const translations = {
  en: {
    // Landing
    "landing.tagline": "AI Playlist Generator",
    "landing.poweredBy": "your vibe. your playlist.",
    "landing.headline.every": "Every",
    "landing.headline.mood": "mood",
    "landing.headline.hasA": "has a",
    "landing.headline.soundtrack": "soundtrack",
    "theme.toggle": "Toggle theme",
    "landing.subtitle":
      "Describe how you feel. Claude reads your Spotify taste and curates 50 tracks, saved directly to your library.",
    "landing.connect": "Connect with Spotify",
    "landing.privacy.pre": "By continuing, you agree to our",
    "landing.privacy.link": "Privacy Policy",
    "landing.moods": [
      "Late Night Drive",
      "Rainy Sunday",
      "Empty Dancefloor",
      "Golden Hour",
      "3AM Solitude",
      "Road Through Nowhere",
      "Melancholy Joy",
      "Summer Party Rooftop",
      "Coastal Fog",
      "Bittersweet Ending",
      "Neon Underpass",
      "Quiet Heartbreak",
    ],

    // Dashboard
    "dashboard.whats": "What's the",
    "dashboard.mood": "mood?",
    "dashboard.basedOn": "Based on your top artists —",
    "dashboard.andMore": "& more",
    "dashboard.tunedTo": "tuned to your sound",
    "dashboard.describeVibe": "describe the vibe",

    // MoodForm
    "form.moodExamples": [
      "Late night drive, rain on the windows",
      "Empty dancefloor at 3AM",
      "First warm Sunday of spring",
      "Melancholy after a long trip",
      "Rooftop party, golden hour",
    ],
    "form.placeholder.withArtist": "e.g. Driving at night with {artist} on shuffle...",
    "form.placeholder.default": "e.g. Late night city drive with neon lights and light rain...",
    "form.energy": "Energy",
    "form.energy.1": "calm",
    "form.energy.2": "relaxed",
    "form.energy.3": "balanced",
    "form.energy.4": "energetic",
    "form.energy.5": "intense",
    "form.claudesPicks": "Claude's picks",
    "form.relatedTo": "Related to",
    "form.swapLeft": "{n} swap left",
    "form.swapsLeft": "{n} swaps left",
    "form.noSwapsLeft": "no swaps left",
    "form.tracks": "tracks",
    "form.playlistNamePlaceholder": "Playlist name...",
    "form.generate": "Generate Playlist",
    "form.generating": "Curating your playlist...",
    "form.saveToSpotify": "Save to Spotify",
    "form.limitReached": "You've reached the limit of {n} playlists for this beta.",
    "form.error.generate": "Failed to generate suggestions",
    "form.error.playlist": "Failed to create playlist",
    "form.finding": "Finding tracks on Spotify...",
    "form.fetchingRelated": "Fetching from Related Artists...",
    "form.replaceDisabled": "No swaps left",
    "form.replaceActive": "Replace this track ({n} left)",

    // Playlist summary
    "summary.saved": "◆ Playlist saved to Spotify",
    "summary.matched": "{found} of {total} tracks matched",
    "summary.openSpotify": "Open in Spotify",
    "summary.newPlaylist": "New Playlist",
    "summary.tracksAdded": "Tracks added",

    // Playlist picker
    "picker.label": "Reference your taste",
    "picker.optional": "(optional)",
    "picker.loading": "Loading playlists...",
    "picker.placeholder": "Choose reference (optional)...",
    "picker.spotifyTaste": "Spotify Taste",
    "picker.topShort": "Your top artists — last month",
    "picker.topMedium": "Your top artists — last 6 months",
    "picker.topLong": "Your top artists — all time",
    "picker.playlists": "Playlists",
    "picker.likedSongs": "Liked Songs",
  },

  pt: {
    // Landing
    "landing.tagline": "Gerador de Playlists com IA",
    "landing.poweredBy": "sua vibe. sua playlist.",
    "landing.headline.every": "Todo",
    "landing.headline.mood": "mood",
    "landing.headline.hasA": "tem uma",
    "landing.headline.soundtrack": "trilha sonora",
    "theme.toggle": "Alternar tema",
    "landing.subtitle":
      "Descreva o que está sentindo. O Claude lê seu gosto no Spotify e cria 50 músicas, salvas direto na sua biblioteca.",
    "landing.connect": "Conectar com o Spotify",
    "landing.privacy.pre": "Ao continuar, você concorda com nossa",
    "landing.privacy.link": "Política de Privacidade",
    "landing.moods": [
      "Madrugada no Carro",
      "Domingo Chuvoso",
      "Pista Vazia",
      "Pôr do Sol",
      "Solidão às 3h",
      "Estrada no Meio do Nada",
      "Alegria Melancólica",
      "Balada anos 2000",
      "Névoa Costeira",
      "Final Agridoce",
      "Passagem com Neon",
      "Desilusão Silenciosa",
    ],

    // Dashboard
    "dashboard.whats": "Qual é o",
    "dashboard.mood": "mood?",
    "dashboard.basedOn": "Baseado nos seus artistas favoritos —",
    "dashboard.andMore": "& mais",
    "dashboard.tunedTo": "no seu estilo",
    "dashboard.describeVibe": "descreva a vibe",

    // MoodForm
    "form.moodExamples": [
      "Madrugada no carro, chovendo",
      "Sozinho às 3 da manhã",
      "Domingo quente de churrasco",
      "Viagem com amigos",
      "Festa bombando com os amigos",
    ],
    "form.placeholder.withArtist": "ex: Dirigindo à noite ouvindo {artist} no shuffle...",
    "form.placeholder.default": "ex: Madrugada na cidade, luzes neon e chuva fina...",
    "form.energy": "Energia",
    "form.energy.1": "calmo",
    "form.energy.2": "relaxado",
    "form.energy.3": "equilibrado",
    "form.energy.4": "agitado",
    "form.energy.5": "intenso",
    "form.claudesPicks": "Escolhas do Claude",
    "form.relatedTo": "Relacionado a",
    "form.swapLeft": "{n} troca restante",
    "form.swapsLeft": "{n} trocas restantes",
    "form.noSwapsLeft": "sem trocas",
    "form.tracks": "músicas",
    "form.playlistNamePlaceholder": "Nome da playlist...",
    "form.generate": "Gerar Playlist",
    "form.generating": "Curando sua playlist...",
    "form.saveToSpotify": "Salvar no Spotify",
    "form.limitReached": "Você atingiu o limite de {n} playlists neste beta.",
    "form.error.generate": "Falha ao gerar sugestões",
    "form.error.playlist": "Falha ao criar a playlist",
    "form.finding": "Buscando músicas no Spotify...",
    "form.fetchingRelated": "Buscando artistas relacionados...",
    "form.replaceDisabled": "Sem trocas restantes",
    "form.replaceActive": "Substituir esta música ({n} restantes)",

    // Playlist summary
    "summary.saved": "◆ Playlist salva no Spotify",
    "summary.matched": "{found} de {total} músicas encontradas",
    "summary.openSpotify": "Abrir no Spotify",
    "summary.newPlaylist": "Nova Playlist",
    "summary.tracksAdded": "Músicas adicionadas",

    // Playlist picker
    "picker.label": "Referencie seu gosto",
    "picker.optional": "(opcional)",
    "picker.loading": "Carregando playlists...",
    "picker.placeholder": "Escolha referência (opcional)...",
    "picker.spotifyTaste": "Gosto Musical",
    "picker.topShort": "Seus top artistas — último mês",
    "picker.topMedium": "Seus top artistas — últimos 6 meses",
    "picker.topLong": "Seus top artistas — desde sempre",
    "picker.playlists": "Playlists",
    "picker.likedSongs": "Músicas Curtidas",
  },

  es: {
    // Landing
    "landing.tagline": "Generador de Playlists con IA",
    "landing.poweredBy": "tu vibe. tu playlist.",
    "landing.headline.every": "Todo",
    "landing.headline.mood": "mood",
    "landing.headline.hasA": "tiene una",
    "landing.headline.soundtrack": "banda sonora",
    "theme.toggle": "Cambiar tema",
    "landing.subtitle":
      "Describe cómo te sientes. Claude lee tu gusto en Spotify y cura 50 canciones, guardadas directamente en tu biblioteca.",
    "landing.connect": "Conectar con Spotify",
    "landing.privacy.pre": "Al continuar, aceptas nuestra",
    "landing.privacy.link": "Política de Privacidad",
    "landing.moods": [
      "Conducción Nocturna",
      "Domingo Lluvioso",
      "Pista Vacía",
      "Hora Dorada",
      "Soledad a las 3AM",
      "Carretera Sin Fin",
      "Alegría Melancólica",
      "Fiesta en la Terraza",
      "Niebla Costera",
      "Final Agridulce",
      "Paso Subterráneo Neón",
      "Desamor Silencioso",
    ],

    // Dashboard
    "dashboard.whats": "¿Cuál es el",
    "dashboard.mood": "mood?",
    "dashboard.basedOn": "Basado en tus artistas favoritos —",
    "dashboard.andMore": "& más",
    "dashboard.tunedTo": "a tu estilo",
    "dashboard.describeVibe": "describe el ambiente",

    // MoodForm
    "form.moodExamples": [
      "Conduciendo de noche, lluvia en las ventanas",
      "Pista vacía a las 3AM",
      "Primer domingo cálido de primavera",
      "Melancolía después de un largo viaje",
      "Fiesta en la terraza, hora dorada",
    ],
    "form.placeholder.withArtist": "ej: Conduciendo de noche con {artist} en shuffle...",
    "form.placeholder.default": "ej: Noche en la ciudad, luces de neón y lluvia fina...",
    "form.energy": "Energía",
    "form.energy.1": "calmado",
    "form.energy.2": "relajado",
    "form.energy.3": "equilibrado",
    "form.energy.4": "energético",
    "form.energy.5": "intenso",
    "form.claudesPicks": "Selección de Claude",
    "form.relatedTo": "Relacionado con",
    "form.swapLeft": "{n} cambio restante",
    "form.swapsLeft": "{n} cambios restantes",
    "form.noSwapsLeft": "sin cambios",
    "form.tracks": "canciones",
    "form.playlistNamePlaceholder": "Nombre de la playlist...",
    "form.generate": "Generar Playlist",
    "form.generating": "Curando tu playlist...",
    "form.saveToSpotify": "Guardar en Spotify",
    "form.limitReached": "Alcanzaste el límite de {n} playlists en esta beta.",
    "form.error.generate": "Error al generar sugerencias",
    "form.error.playlist": "Error al crear la playlist",
    "form.finding": "Buscando canciones en Spotify...",
    "form.fetchingRelated": "Buscando artistas relacionados...",
    "form.replaceDisabled": "Sin cambios restantes",
    "form.replaceActive": "Reemplazar esta canción ({n} restantes)",

    // Playlist summary
    "summary.saved": "◆ Playlist guardada en Spotify",
    "summary.matched": "{found} de {total} canciones encontradas",
    "summary.openSpotify": "Abrir en Spotify",
    "summary.newPlaylist": "Nueva Playlist",
    "summary.tracksAdded": "Canciones añadidas",

    // Playlist picker
    "picker.label": "Referencia tu gusto",
    "picker.optional": "(opcional)",
    "picker.loading": "Cargando playlists...",
    "picker.placeholder": "Elige referencia (opcional)...",
    "picker.spotifyTaste": "Gusto Musical",
    "picker.topShort": "Tus artistas top — último mes",
    "picker.topMedium": "Tus artistas top — últimos 6 meses",
    "picker.topLong": "Tus artistas top — siempre",
    "picker.playlists": "Playlists",
    "picker.likedSongs": "Canciones que te gustan",
  },
} as const;

type TranslationKey = keyof (typeof translations)["en"];
type Params = Record<string, string | number>;

export function translate(lang: Lang, key: TranslationKey, params?: Params): string {
  const dict = translations[lang] as Record<string, unknown>;
  const val = (dict[key] ?? translations.en[key]) as string | string[];
  if (Array.isArray(val)) return val.join(", "); // shouldn't be called on array keys
  if (!params) return val;
  return val.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`));
}

export function getArray(lang: Lang, key: TranslationKey): string[] {
  const dict = translations[lang] as Record<string, unknown>;
  const val = dict[key] ?? translations.en[key];
  return Array.isArray(val) ? (val as string[]) : [];
}
