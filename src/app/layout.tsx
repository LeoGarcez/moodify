import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SessionProvider } from "@/components/providers/session-provider";
import { LangProvider } from "@/contexts/lang-context";

export const metadata: Metadata = {
  title: "Moodify — AI Playlist Generator",
  description:
    "Describe your mood, get a perfectly curated Spotify playlist powered by Claude AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">
        <LangProvider>
          <SessionProvider>{children}</SessionProvider>
        </LangProvider>
      </body>
    </html>
  );
}
