// Same platform icons as the Proova app (frontend/components/platform-icon.tsx).
import React from "react";

/** Common platforms a seller shares links on, in the order shown as chips. */
export const PLATFORMS = ["Instagram", "TikTok", "Facebook", "WhatsApp", "Snapchat", "YouTube"];

export function normalizePlatform(name: string): string | null {
  const n = (name || "").toLowerCase().trim();
  if (n.includes("tiktok")) return "tiktok";
  if (n.includes("snap")) return "snapchat";
  if (n.includes("insta")) return "instagram";
  if (n.includes("facebook") || n === "fb") return "facebook";
  if (n.includes("youtube") || n === "yt") return "youtube";
  if (n.includes("whatsapp") || n === "wa") return "whatsapp";
  if (n === "x" || n.includes("twitter")) return "x";
  if (n.includes("telegram") || n === "tg") return "telegram";
  return null;
}

// Brand background + glyph colour per platform. Instagram uses its gradient.
const BRAND: Record<string, { bg: string; fg: string }> = {
  tiktok: { bg: "bg-black", fg: "text-white" },
  snapchat: { bg: "bg-[#FFFC00]", fg: "text-black" },
  instagram: { bg: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]", fg: "text-white" },
  facebook: { bg: "bg-[#1877F2]", fg: "text-white" },
  youtube: { bg: "bg-[#FF0000]", fg: "text-white" },
  whatsapp: { bg: "bg-[#25D366]", fg: "text-white" },
  x: { bg: "bg-black", fg: "text-white" },
  telegram: { bg: "bg-[#229ED9]", fg: "text-white" },
};

function Glyph({ kind }: { kind: string }) {
  const p = { viewBox: "0 0 24 24", width: "62%", height: "62%" } as const;
  switch (kind) {
    case "tiktok":
      return (
        <svg {...p} aria-hidden="true">
          <path fill="currentColor" d="M14 3v10.2a3.8 3.8 0 1 1-3-3.7V6.2c-3.8-.2-7 2.8-7 6.7A6.8 6.8 0 0 0 10.8 20c3.7 0 6.7-3 6.7-6.7V8.2c1.2.8 2.6 1.3 4.1 1.3V6.5c-1.5 0-3-.7-3.9-1.8A5.4 5.4 0 0 1 16.9 3H14Z" />
        </svg>
      );
    case "snapchat":
      return (
        <svg {...p} aria-hidden="true">
          <path fill="currentColor" d="M12 3c2.3 0 4.2 1.9 4.2 4.2v3.2c0 .6.6 1.1 1.2 1.5.7.4 1.6.6 1.6 1.5 0 .6-.5 1-1.2 1.3-.6.2-1.2.4-1.2 1 0 .8.9 1.1.9 1.8 0 .7-.7.8-1.3.9-.6.1-1.1.2-1.3.6-.3.5-.2 1.2-.9 1.3-.7.1-1.7-.4-2.8-.4s-2.1.5-2.8.4c-.7-.1-.6-.8-.9-1.3-.2-.4-.7-.5-1.3-.6-.6-.1-1.3-.2-1.3-.9 0-.7.9-1 .9-1.8 0-.6-.6-.8-1.2-1-.7-.3-1.2-.7-1.2-1.3 0-.9.9-1.1 1.6-1.5.6-.4 1.2-.9 1.2-1.5V7.2C7.8 4.9 9.7 3 12 3Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...p} aria-hidden="true">
          <path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 6.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6ZM18 6.3a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...p} aria-hidden="true">
          <path fill="currentColor" d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.4-.1-2.7-.1-2.6 0-4.4 1.6-4.4 4.5V11H7v3h2.7v8h3.8Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...p} aria-hidden="true">
          <path fill="currentColor" d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12c0 1.7.1 3.4.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.3-1.4.4-3.1.4-4.8 0-1.7-.1-3.4-.4-4.8ZM10.2 15.2V8.8l5.6 3.2-5.6 3.2Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...p} aria-hidden="true">
          <path fill="currentColor" d="M12 2a9.5 9.5 0 0 0-8.1 14.5L3 22l5.6-1.7A9.5 9.5 0 1 0 12 2Zm5.5 13.2c-.2.6-1.1 1.1-1.5 1.2-.4.1-.8.2-1.4 0-.4-.1-.9-.3-1.5-.6a12.2 12.2 0 0 1-4.5-4c-.5-.9-.6-1.6-.5-2.1.1-.4.5-.9.9-1.1.2-.1.4-.1.6 0l.5 1.2c.1.2.1.4 0 .5l-.3.4c-.1.1-.2.3-.1.5.1.2.5 1 1.1 1.6.7.7 1.5 1.2 1.7 1.3.2.1.4.1.5 0l.6-.7c.1-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.3Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...p} aria-hidden="true">
          <path fill="currentColor" d="M18.7 2H22l-7.2 8.2L23 22h-6.6l-5.1-6.7L5.2 22H2l7.8-9L1 2h6.7l4.6 6.1L18.7 2Zm-1.2 18h1.8L6.7 3.9H4.8L17.5 20Z" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...p} aria-hidden="true">
          <path fill="currentColor" d="M21.8 4.6 3.4 11.7c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.5c.2.6.3.6.7.2l2.6-2.5 5.4 4c1 .6 1.7.3 2-1l3.4-15.8c.4-1.7-.6-2.4-1.6-1.9Zm-3 3.3-9.5 8.6-.4 3.8-1.4-4.5 11.6-7.3c.5-.3.9.1-.3 1.4Z" />
        </svg>
      );
    default:
      return null;
  }
}

/** A rounded, brand-coloured platform icon. Falls back to the first letter. */
export function PlatformIcon({ name, size = 24 }: { name: string; size?: number }) {
  const key = normalizePlatform(name);
  const brand = key ? BRAND[key] : null;
  const style = { width: size, height: size };
  if (!brand || !key) {
    return (
      <span
        style={style}
        className="inline-flex items-center justify-center rounded-lg border border-black/10 bg-white text-[11px] font-bold text-app-ink"
        aria-hidden="true"
      >
        {(name || "?").trim().slice(0, 1).toUpperCase()}
      </span>
    );
  }
  return (
    <span
      style={style}
      className={`inline-flex items-center justify-center rounded-[26%] ${brand.bg} ${brand.fg} shadow-[0_6px_16px_-8px_rgba(0,0,0,0.35)]`}
      aria-hidden="true"
    >
      <Glyph kind={key} />
    </span>
  );
}
