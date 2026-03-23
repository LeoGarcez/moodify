"use client";

import { useState } from "react";
import { User, X } from "lucide-react";

type IconProps = { className?: string; style?: React.CSSProperties };

const GithubIcon = ({ className, style }: IconProps) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = ({ className, style }: IconProps) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const XIcon = ({ className, style }: IconProps) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const PROFILE = {
  name: "Leonardo Garcez",
  description: "Building things with code.",
  links: [
    { label: "GitHub", href: "https://github.com/LeoGarcez", Icon: GithubIcon },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/leonardogarcez/",
      Icon: LinkedinIcon,
    },
    {
      label: "X",
      href: "https://x.com/leugarcez",
      Icon: XIcon,
    },
  ],
};

export function ProfileButton({ bottom = "bottom-6" }: { bottom?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`fixed ${bottom} right-20 z-50 flex flex-col items-end gap-2`}>
      {open && (
        <div
          className="flex flex-col gap-3 p-4 rounded-xl text-xs w-56"
          style={{
            background: "var(--bg-card)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid var(--border-mid)",
            boxShadow: "0 20px 40px -8px rgba(0,0,0,0.4)",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-xs" style={{ color: "var(--text-secondary)" }}>
                {PROFILE.name}
              </p>
              <p className="mt-0.5" style={{ color: "var(--text-dim)", fontSize: "0.65rem" }}>
                {PROFILE.description}
              </p>
            </div>
            <button onClick={() => setOpen(false)} style={{ color: "var(--text-dim)" }}>
              <X className="w-3 h-3" />
            </button>
          </div>

          <div
            className="flex flex-col gap-1 pt-2"
            style={{ borderTop: "1px solid var(--border-subtle)" }}
          >
            {PROFILE.links.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors"
                style={{ background: "var(--bg-input)", color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--bg-input-hover)";
                  e.currentTarget.style.color = "#e8a020";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--bg-input)";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: "inherit" }} />
                <span>{label}</span>
              </a>
            ))}
          </div>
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
        title="About"
      >
        <User className="w-5 h-5" />
      </button>
    </div>
  );
}
