"use client";

/**
 * Thin client-side wrapper that renders the VibeBackground canvas.
 * Necessary because the parent DashboardPage is a Server Component,
 * but canvas animation requires client-side hooks.
 */

import { VibeBackground } from "./vibe-background";
import type { VibeConfig } from "@/lib/vibe";

interface DashboardClientProps {
  vibe: VibeConfig;
}

export function DashboardClient({ vibe }: DashboardClientProps) {
  return <VibeBackground vibe={vibe} />;
}
