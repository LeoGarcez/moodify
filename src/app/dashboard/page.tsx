import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import { getSpotifyUser, getUserTopProfile } from "@/lib/spotify";
import { detectVibe } from "@/lib/vibe";
import { getUserPlaylistCount } from "@/lib/db";
import { UserHeader } from "@/components/dashboard/user-header";
import { MoodForm } from "@/components/dashboard/mood-form";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { DonateButton } from "@/components/dashboard/donate-button";
import { ProfileButton } from "@/components/dashboard/profile-button";
import { GhostArtists } from "@/components/dashboard/ghost-artists";

const PLAYLIST_LIMIT = 2;

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.accessToken) {
    redirect("/");
  }

  const [user, topProfile] = await Promise.all([
    getSpotifyUser(session.accessToken),
    getUserTopProfile("medium_term", session.accessToken).catch(() => null),
  ]);

  const playlistsUsed = await getUserPlaylistCount(user.id);

  const topArtistNames = topProfile?.topArtists.slice(0, 8).map((a) => a.name) ?? [];
  const topGenres = topProfile?.topGenres ?? [];
  const vibe = detectVibe(topGenres);

  return (
    <div className="relative min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
      {/* Dynamic animated canvas background (client-rendered) */}
      <DashboardClient vibe={vibe} />

      {/* Film grain on top of canvas */}
      <div className="grain-overlay" />

      {/* Vignette */}
      <div className="vignette" />

      {/* Header */}
      <div className="relative z-20">
        <UserHeader user={user} />
      </div>

      <DonateButton />
      <ProfileButton />

      {/* Full-page prompting area */}
      <main className="relative z-20 flex-1 flex flex-col">

        {/* Ghost artist names */}
        <GhostArtists names={topArtistNames} />

        {/* Prompt panel */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-6 py-12">
          <div 
            className="w-full max-w-xl relative flex flex-col p-8 md:p-12 rounded-2xl"
            style={{
              background: "var(--bg-surface)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid var(--border)",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255,255,255,0.02)",
            }}
          >
            {/* Subtle inner glow matching vibe */}
            <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 pointer-events-none rounded-t-2xl"
              style={{
                background: `radial-gradient(ellipse at top, hsla(${vibe.hue1}, ${vibe.saturation}%, ${vibe.lightness}%, 0.08), transparent 70%)`
              }}
            />

            <div className="relative z-10">
              <DashboardHeading
                topArtistNames={topArtistNames}
                topGenres={topGenres}
                hue1={vibe.hue1}
                hue2={vibe.hue2}
              />

              <MoodForm
                topArtistNames={topArtistNames}
                topGenres={topGenres}
                playlistsUsed={playlistsUsed}
                playlistLimit={PLAYLIST_LIMIT}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
