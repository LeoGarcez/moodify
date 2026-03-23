export interface SpotifyTrack {
  id: string;
  uri: string;
  name: string;
  popularity: number;
  artists: Array<{ name: string }>;
  album: {
    name: string;
    images: Array<{ url: string; width: number; height: number }>;
  };
  duration_ms: number;
  external_urls: {
    spotify: string;
  };
}

export interface SpotifyUser {
  id: string;
  display_name: string;
  email: string;
  images: Array<{ url: string; width: number; height: number }>;
  external_urls: {
    spotify: string;
  };
}

export interface SpotifyPlaylist {
  id: string;
  name: string;
  external_urls: {
    spotify: string;
  };
  images: Array<{ url: string }>;
  tracks: {
    total: number;
  };
}

export interface ClaudeTrackSuggestion {
  title: string;
  artist: string;
  reason: string;
  spotifyUri?: string; // pre-resolved in Related Artists mode
}
