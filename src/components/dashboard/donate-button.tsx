"use client";

import { useState } from "react";
import { Coffee, Check, X } from "lucide-react";

// Configure your own donation links here
const PIX_KEY = "3187b7fc-c206-4d74-97e8-831a8b32d2cf"
const KOFI_URL = "https://ko-fi.com/leugarcez"

export function DonateButton({ bottom = "bottom-6" }: { bottom?: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!PIX_KEY && !KOFI_URL) return null;

  function copyPix() {
    navigator.clipboard.writeText(PIX_KEY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={`fixed ${bottom} right-6 z-50 flex flex-col items-end gap-2`}>
      {open && (
        <div
          className="flex flex-col gap-2 p-4 rounded-xl text-xs w-56"
          style={{
            background: "var(--bg-card)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid var(--border-mid)",
            boxShadow: "0 20px 40px -8px rgba(0,0,0,0.8)",
          }}
        >
          <div className="flex items-center justify-between mb-1">
            <span style={{ color: "var(--text-dim)", letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "0.6rem" }}>
              support the project
            </span>
            <button onClick={() => setOpen(false)} style={{ color: "var(--text-dim)" }}>
              <X className="w-3 h-3" />
            </button>
          </div>

          {KOFI_URL && (
            <a
              href={KOFI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-colors"
              style={{ background: "var(--bg-input)", color: "var(--text-secondary)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-input-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg-input)")}
            >
              <Coffee className="w-3.5 h-3.5 shrink-0" style={{ color: "#e8a020" }} />
              <span>Ko-fi</span>
            </a>
          )}

          {PIX_KEY && (
            <button
              onClick={copyPix}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-colors text-left"
              style={{ background: "var(--bg-input)", color: "var(--text-secondary)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-input-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg-input)")}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 shrink-0" style={{ color: "#4ade80" }} />
              ) : (
                <span className="w-3.5 h-3.5 shrink-0 flex items-center justify-center font-bold text-xs" style={{ color: "#e8a020" }}>
                  ₱
                </span>
              )}
              <span>{copied ? "Key copied!" : "Pix"}</span>
            </button>
          )}
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-center w-11 h-11 rounded-full transition-all"
        style={{
          background: open ? "rgba(232,160,32,0.15)" : "var(--bg-input)",
          border: `1px solid ${open ? "rgba(232,160,32,0.3)" : "var(--border-mid)"}`,
          color: open ? "#e8a020" : "var(--text-muted)",
        }}
        onMouseEnter={(e) => {
          if (!open) {
            e.currentTarget.style.background = "var(--bg-input-hover)";
            e.currentTarget.style.color = "var(--text-secondary)";
          }
        }}
        onMouseLeave={(e) => {
          if (!open) {
            e.currentTarget.style.background = "var(--bg-input)";
            e.currentTarget.style.color = "var(--text-muted)";
          }
        }}
        title="Support the project"
      >
        <Coffee className="w-5 h-5" />
      </button>
    </div>
  );
}
