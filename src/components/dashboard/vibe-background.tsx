"use client";

import { useEffect, useRef } from "react";
import type { VibeConfig } from "@/lib/vibe";

interface VibeBackgroundProps {
  vibe: VibeConfig;
}

// Lerp helper
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// Energy level (1–5) → animation multipliers
function energyMultipliers(e: number) {
  const t = (e - 1) / 4; // 0..1
  return {
    waveHeightMult: lerp(0.28, 1.7, t),  // calm: tiny waves, intense: big
    speedMult:      lerp(0.25, 2.2, t),  // calm: slow drift, intense: fast churn
    morphMult:      lerp(0.25, 2.5, t),  // calm: barely moves, intense: churns
    numLinesMult:   lerp(0.5,  1.8, t),  // calm: fewer strands, intense: more
    alphaMult:      lerp(0.6,  1.6, t),  // calm: dim, intense: bright
  };
}

export function VibeBackground({ vibe }: VibeBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const lastFrameRef = useRef(0);

  // Current (smoothly interpolated) multipliers — start at energy 3 (balanced)
  const curMult = useRef(energyMultipliers(3));
  const targetMult = useRef(energyMultipliers(3));

  const {
    hue1,
    hue2,
    hue3,
    saturation,
    lightness,
    opacity, // This is low (e.g. 0.08 - 0.14) based on vibe.ts
    speed,
    morphSpeed,
    blobCount,
  } = vibe;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const onEnergyChange = (e: Event) => {
      const energy = (e as CustomEvent<{ energy: number }>).detail.energy;
      targetMult.current = energyMultipliers(energy);
    };
    window.addEventListener("energy-change", onEnergyChange);

    // CSS Transition will handle the fade-in efficiently
    // Just trigger it shortly after mount
    const tId = setTimeout(() => {
      canvas.style.opacity = "1";
    }, 50);

    // Target ~30fps to keep it extremely lightweight on any device
    const TARGET_MS = 1000 / 30;

    const tick = (timestamp: number) => {
      rafRef.current = requestAnimationFrame(tick);

      if (timestamp - lastFrameRef.current < TARGET_MS) return;
      lastFrameRef.current = timestamp;

      const { width: W, height: H } = canvas;

      // ── 0. SMOOTH INTERPOLATION of energy multipliers ───────────────────
      const LERP_SPEED = 0.06;
      const cm = curMult.current;
      const tm = targetMult.current;
      cm.waveHeightMult = lerp(cm.waveHeightMult, tm.waveHeightMult, LERP_SPEED);
      cm.speedMult      = lerp(cm.speedMult,      tm.speedMult,      LERP_SPEED);
      cm.morphMult      = lerp(cm.morphMult,       tm.morphMult,      LERP_SPEED);
      cm.numLinesMult   = lerp(cm.numLinesMult,   tm.numLinesMult,   LERP_SPEED);
      cm.alphaMult      = lerp(cm.alphaMult,       tm.alphaMult,      LERP_SPEED);

      // ── 1. BASE CAPA "WASH" ──────────────────────────────────────────────
      const isLight = document.documentElement.getAttribute("data-theme") === "light";

      ctx.fillStyle = isLight ? "#ededed" : "#080808";
      ctx.fillRect(0, 0, W, H);

      const rx = W * 0.8;
      const ry = H * 0.8;
      const radius = Math.max(W, H) * 0.9;

      const grad = ctx.createRadialGradient(rx, ry, W * 0.1, rx, ry, radius);

      const washOpacity = Math.min(1, opacity * (isLight ? 4 : 1.5));
      const washL = isLight ? Math.max(20, lightness - 30) : lightness;
      const washS = isLight ? Math.min(100, saturation + 10) : saturation;

      grad.addColorStop(0, `hsla(${hue1}, ${washS}%, ${washL}%, ${washOpacity})`);
      grad.addColorStop(0.5, `hsla(${hue2}, ${washS}%, ${washL - 10}%, ${washOpacity * 0.5})`);
      grad.addColorStop(1, `hsla(${hue3}, ${washS}%, ${washL - 20}%, 0)`);

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // ── 2. ONDAS / WAVES ────────────────────────────────────────────────
      // Update global time — speed scaled by energy
      timeRef.current += morphSpeed * cm.morphMult;
      const t = timeRef.current;

      // Number of strands scales with energy
      const numLines = Math.round((blobCount * 2 + 1) * cm.numLinesMult);

      // Position the waves slightly below center for balance
      const centerY = H * 0.6;

      // Wave height scales with vibe speed AND energy
      const waveHeight = H * 0.18 * (speed * 1.2 + 0.5) * cm.waveHeightMult;

      // We'll use global composite operation 'screen' or 'lighter' to make them glow subtly 
      // over each other
      ctx.globalCompositeOperation = isLight ? "multiply" : "screen";
      ctx.lineWidth = window.devicePixelRatio > 1 ? 1.5 : 1;

      for (let i = 0; i < numLines; i++) {
        // progress goes from 0 to 1 across the lines
        const progress = i / (numLines - 1); 
        
        // Cycle colors between the vibe's hues
        const lineHues = [hue1, hue2, hue3, hue1 + 20, hue3 - 20];
        const lineHue = lineHues[i % lineHues.length];
        
        ctx.beginPath();
        let started = false;
        
        // Draw the line from left to right (resolution depends on screen width)
        // Stepping by 5px or 10px gives smooth enough curves
        const step = Math.max(4, Math.floor(W / 200));

        for (let x = 0; x <= W; x += step) {
          // Normalize x coordinate
          const nx = x / W;
          
          // Combine two sine waves to make an irregular, organic wave shape
          // Frequency shifts based on the line's index so they intertwine
          const freq1 = 1.5 + progress * 1.2;
          const freq2 = 3.0 - progress * 0.8;
          
          const sin1 = Math.sin((nx * freq1 * Math.PI * 2) + t * cm.speedMult + progress * Math.PI);
          const sin2 = Math.sin((nx * freq2 * Math.PI) - t * 1.5 * cm.speedMult + progress * 2);
          
          // An envelope function makes the waves taper perfectly at the left/right edges
          const envelope = Math.sin(nx * Math.PI); // 0 at edges, 1 in center

          const yOffset = ((sin1 * 0.6) + (sin2 * 0.4)) * waveHeight * envelope;
          
          // Spread the lines vertically depending on progress
          const verticalSpread = (progress - 0.5) * (H * 0.12);
          
          const y = centerY + yOffset + verticalSpread;
          
          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else {
            ctx.lineTo(x, y);
          }
        }

        // Draw the line
        // The waves can have a slightly higher alpha since they are thin
        const lineAlpha = Math.min(1, opacity * (isLight ? 6 : 2.5) * cm.alphaMult);
        const lineL = isLight ? Math.max(15, lightness - 25) : lightness + 10;
        const lineS = isLight ? Math.min(100, saturation + 20) : saturation;
        ctx.strokeStyle = `hsla(${lineHue}, ${lineS}%, ${lineL}%, ${lineAlpha})`;
        ctx.stroke();
      }
      
      // Reset composite operation
      ctx.globalCompositeOperation = "source-over";
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("energy-change", onEnergyChange);
      clearTimeout(tId);
      cancelAnimationFrame(rafRef.current);
    };
  }, [vibe, hue1, hue2, hue3, saturation, lightness, opacity, speed, morphSpeed, blobCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="vibe-canvas"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        willChange: "opacity", // Optimized hardware fading
        transition: "opacity 1.5s ease-out 0.2s", // Smooth slow fade in
        opacity: 0,
      }}
    />
  );
}
