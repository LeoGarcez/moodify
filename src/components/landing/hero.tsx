"use client";

import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { SpotifyLoginBtn } from "./spotify-login-btn";
import { LangSwitcher } from "@/components/lang-switcher";
import { useLang } from "@/contexts/lang-context";
import { DonateButton } from "@/components/dashboard/donate-button";
import { ProfileButton } from "@/components/dashboard/profile-button";

export function Hero() {
  const { t, arr, theme, toggleTheme } = useLang();

  const moods = arr("landing.moods");
  const tickerItems = [...moods, ...moods];

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: "var(--bg)" }}>
      {/* Film grain */}
      <div className="grain-overlay" />
      {/* Vignette */}
      <div className="vignette" />

      {/* ── Cinematic background: slow panning gradient ── */}
      <div
        className="absolute inset-0 animate-pan-slow"
        style={{
          background: theme === "light"
            ? "radial-gradient(ellipse 90% 70% at 20% 60%, rgba(232,160,32,0.06) 0%, transparent 55%), radial-gradient(ellipse 70% 80% at 80% 30%, rgba(200,210,240,0.4) 0%, transparent 60%), linear-gradient(160deg, #efefef 0%, #f2f2f2 40%, #f0ede8 100%)"
            : "radial-gradient(ellipse 90% 70% at 20% 60%, rgba(232,160,32,0.07) 0%, transparent 55%), radial-gradient(ellipse 70% 80% at 80% 30%, rgba(20,20,60,0.6) 0%, transparent 60%), linear-gradient(160deg, #0a0a0a 0%, #080808 40%, #0d0b07 100%)",
        }}
      />

      {/* ── Horizontal glow streak (car headlight effect) ── */}
      <motion.div
        className="absolute top-[55%] left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(232,160,32,0.25) 30%, rgba(232,160,32,0.6) 50%, rgba(232,160,32,0.25) 70%, transparent 100%)",
          filter: "blur(1px)",
        }}
        animate={{ opacity: [0.3, 0.8, 0.3], scaleY: [1, 3, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── Top nav bar ────────────────────────────────────── */}
      <header className="relative z-20 flex items-center justify-between px-8 pt-8">
        <motion.div
          className="label-tag"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#e8a020" }}
          />
          Moodify
        </motion.div>

        <motion.div
          className="flex items-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <LangSwitcher />
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center transition-colors"
            style={{ color: "var(--text-dim)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#e8a020")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
            title={t("theme.toggle")}
          >
            {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "var(--text-dim)", letterSpacing: "0.2em" }}
          >
            {t("landing.tagline")}
          </span>
        </motion.div>
      </header>

      {/* ── Main content ────────────────────────────────────── */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">

        {/* Label */}
        <motion.div
          className="label-tag mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="cinematic-divider" />
          {t("landing.poweredBy")}
          <div className="cinematic-divider" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-sans font-bold leading-none tracking-tight mb-6"
          style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)", color: "var(--text-primary)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
        >
          {t("landing.headline.every")}{" "}
          <span className="text-gradient">{t("landing.headline.mood")}</span>
          <br />
          {t("landing.headline.hasA")}
          <br />
          <span style={{ color: "var(--text-faint)" }}>{t("landing.headline.soundtrack")}</span>
          <span style={{ color: "#e8a020" }}>.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="max-w-md mx-auto mb-12 leading-relaxed"
          style={{ color: "var(--text-muted)", fontSize: "1rem" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          {t("landing.subtitle")}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          <SpotifyLoginBtn />
        </motion.div>
      </main>

      <DonateButton bottom="bottom-20" />
      <ProfileButton bottom="bottom-20" />

      {/* ── Bottom mood ticker ───────────────────────────────── */}
      <div className="relative z-20 border-t border-white/[0.04] py-4 overflow-hidden">
        <div className="ticker-wrapper">
          <div className="ticker-inner">
            {tickerItems.map((mood, i) => (
              <span key={i} className="inline-flex items-center gap-6 px-6">
                <span
                  className="text-xs tracking-widest uppercase"
                  style={{ color: "#333", letterSpacing: "0.18em" }}
                >
                  {mood}
                </span>
                <span style={{ color: "#e8a020", fontSize: "0.5rem" }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
