"use client";

import * as React from "react";

/**
 * Mobile and tablet hero ribbons. Three channels enter from the top edge of the screen, run down the
 * right side past the headline and button, then fan out across the bottom, each named along its curve.
 * Paths are built from the real layout (screen size and where the hero's text ends), so they fit every phone.
 */
export function MobileRibbons({ anchorId }: { anchorId: string }) {
  const [box, setBox] = React.useState<{ w: number; h: number; y: number } | null>(null);

  React.useLayoutEffect(() => {
    const measure = () => {
      const anchor = document.getElementById(anchorId);
      if (!anchor) return;
      const h = document.documentElement.clientHeight;
      const y = anchor.getBoundingClientRect().bottom + window.scrollY;
      setBox({ w: document.documentElement.clientWidth, h: Math.max(h, y + 260), y });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [anchorId]);

  if (!box) return null;
  const { w: W, h: H, y: Y } = box;
  // Room below the text for the fan-out.
  const R = H - Y;

  // Each path runs from the left edge (fan-out) up to the top edge, so the labels read left to right.
  // The draw-in runs in reverse, so on screen the ribbons arrive from the top.
  const ribbons = [
    {
      id: "m-b",
      width: 26,
      stops: ["#8A2BFF", "#2F7BFF", "#8A2BFF", "#FFB000"],
      d: `M -90,${Y + R * 0.3} C ${W * 0.36},${Y + R * 0.12} ${W - 2},${Y + R * 0.1} ${W - 2},${Y - 30}
          C ${W - 2},${Y - 200} ${W + 10},30 ${W * 0.8},-50`,
      label: "Instagram",
      offset: "22%",
      sway: "ribbon-sway-b",
    },
    {
      id: "m-a",
      width: 32,
      stops: ["#FF2D2D", "#FFB000", "#2F7BFF", "#8A2BFF"],
      d: `M -90,${Y + R * 0.66} C ${W * 0.3},${Y + R * 0.58} ${W + 2},${Y + R * 0.42} ${W + 2},${Y + R * 0.12}
          C ${W + 2},${Y - 160} ${W + 12},70 ${W * 0.9},-50`,
      label: "TikTok",
      offset: "24%",
      sway: "ribbon-sway-a",
    },
    {
      id: "m-c",
      width: 20,
      stops: ["#FF2D2D", "#FF6A2D", "#FFB000", "#FF6A2D"],
      d: `M -90,${Y + R * 0.94} C ${W * 0.42},${Y + R * 0.9} ${W * 1.02},${Y + R * 0.7} ${W * 1.02},${Y + R * 0.36}
          C ${W * 1.02},${Y - 40} ${W * 1.26},100 ${W * 1.02},-40`,
      label: "WhatsApp",
      offset: "26%",
      sway: "ribbon-sway-c",
    },
  ];

  return (
    <svg
      className="pointer-events-none absolute left-0 top-0 z-0 lg:hidden"
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden="true"
    >
      <defs>
        {ribbons.map((r) => (
          <linearGradient key={r.id} id={`${r.id}-g`} gradientUnits="userSpaceOnUse" x1={W} y1={0} x2={0} y2={H}>
            {r.stops.map((c, i) => (
              <stop key={i} offset={`${(i / (r.stops.length - 1)) * 100}%`} stopColor={c} />
            ))}
          </linearGradient>
        ))}
      </defs>

      {ribbons.map((r) => (
        <g key={r.id} className={r.sway}>
          <path id={r.id} className="ribbon-draw-rev" pathLength={1} d={r.d} fill="none" stroke={`url(#${r.id}-g)`} strokeWidth={r.width} strokeLinecap="round" />
          <path className="ribbon-draw-rev" pathLength={1} d={r.d} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={3} strokeLinecap="round" opacity={0.16} transform="translate(0,-6)" />
          <text className="ribbon-label" fill="#fff" fontSize={Math.max(10, r.width * 0.46)} fontWeight={600} letterSpacing="0.02em" dominantBaseline="central">
            <textPath href={`#${r.id}`} startOffset={r.offset} textAnchor="middle">
              {r.label}
            </textPath>
          </text>
        </g>
      ))}
    </svg>
  );
}
