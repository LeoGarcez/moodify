"use client";

import { signOut } from "next-auth/react";
import Image from "next/image";
import { LogOut, Sun, Moon } from "lucide-react";
import type { SpotifyUser } from "@/types/spotify";
import { useLang } from "@/contexts/lang-context";

interface UserHeaderProps {
  user: SpotifyUser;
}

export function UserHeader({ user }: UserHeaderProps) {
  const avatarUrl = user.images?.[0]?.url;
  const { theme, toggleTheme } = useLang();

  return (
    <header
      className="flex items-center justify-between px-6 md:px-10 py-4 border-b"
      style={{ borderColor: "var(--border)", background: "var(--bg-header)" }}
    >
      {/* Logo */}
      <div className="label-tag">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#e8a020" }} />
        Moodify
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={user.display_name}
            width={28}
            height={28}
            className="rounded-full"
            style={{ filter: "grayscale(30%)" }}
          />
        ) : (
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold"
            style={{ background: "var(--bg-input)", color: "var(--text-muted)", border: "1px solid var(--border-mid)" }}
          >
            {user.display_name?.[0]?.toUpperCase() ?? "?"}
          </div>
        )}
        <span className="text-xs hidden sm:block" style={{ color: "var(--text-dim)" }}>
          {user.display_name}
        </span>

        <div style={{ width: "1px", height: "16px", background: "var(--border-mid)" }} />

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center transition-colors"
          style={{ color: "var(--text-dim)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#e8a020")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        <div style={{ width: "1px", height: "16px", background: "var(--border-mid)" }} />

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-1.5 text-xs transition-colors"
          style={{ color: "var(--text-dim)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#e8a020")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
        >
          <LogOut className="w-3 h-3" />
          <span className="hidden sm:block tracking-wider uppercase" style={{ fontSize: "0.65rem" }}>
            Sign out
          </span>
        </button>
      </div>
    </header>
  );
}
