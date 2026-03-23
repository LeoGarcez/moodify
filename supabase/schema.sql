create table playlist_events (
  id uuid primary key default gen_random_uuid(),
  spotify_user_id text not null,
  spotify_email text,
  display_name text,
  prompt text not null,
  playlist_id text not null,
  playlist_name text not null,
  tracks_found integer not null,
  tracks_total integer not null,
  created_at timestamptz not null default now()
);

-- Index for fast per-user count queries
create index playlist_events_user_idx on playlist_events (spotify_user_id);

-- Enable Row Level Security
alter table playlist_events enable row level security;
