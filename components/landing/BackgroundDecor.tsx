"use client";
import * as React from "react";

const SPLINE = { calcMode: "spline", keyTimes: "0;0.5;1", keySplines: "0.42 0 0.58 1;0.42 0 0.58 1", repeatCount: "indefinite" } as const;

const A = {
  dur: "11s",
  values: `M220,720 C 420,610 520,760 700,630 C 870,510 880,360 1030,300 C 1120,260 1160,220 1220,180;
           M220,710 C 440,630 510,740 700,620 C 890,500 870,380 1030,310 C 1125,270 1160,235 1220,190;
           M220,720 C 420,610 520,760 700,630 C 870,510 880,360 1030,300 C 1120,260 1160,220 1220,180`,
  hi: `M220,708 C 420,596 520,744 700,616 C 870,496 880,346 1030,286 C 1120,246 1160,208 1220,168;
       M220,700 C 440,612 510,728 700,606 C 890,486 870,364 1030,296 C 1125,256 1160,222 1220,178;
       M220,708 C 420,596 520,744 700,616 C 870,496 880,346 1030,286 C 1120,246 1160,208 1220,168`,
};
const B = {
  dur: "13s",
  values: `M260,360 C 420,430 540,300 700,360 C 860,420 930,520 1060,470 C 1140,440 1180,470 1220,485;
           M260,350 C 430,440 530,312 700,350 C 870,410 920,532 1060,478 C 1145,448 1180,476 1220,490;
           M260,360 C 420,430 540,300 700,360 C 860,420 930,520 1060,470 C 1140,440 1180,470 1220,485`,
  hi: `M260,350 C 420,420 540,290 700,350 C 860,410 930,510 1060,460 C 1140,430 1180,460 1220,475;
       M260,342 C 430,430 530,302 700,342 C 870,402 920,522 1060,468 C 1145,438 1180,466 1220,482;
       M260,350 C 420,420 540,290 700,350 C 860,410 930,510 1060,460 C 1140,430 1180,460 1220,475`,
};
const C = {
  dur: "15s",
  values: `M180,560 C 390,520 520,650 710,560 C 900,470 970,400 1100,380 C 1160,372 1190,360 1220,350;
           M180,552 C 402,530 510,640 710,552 C 912,480 960,410 1100,388 C 1168,380 1192,368 1220,356;
           M180,560 C 390,520 520,650 710,560 C 900,470 970,400 1100,380 C 1160,372 1190,360 1220,350`,
};
const first = (v: string) => v.split(";")[0].trim();

function Label({ href, offset, size, children }: { href: string; offset: string; size: number; children: string }) {
  return (
    <text className="ribbon-label" fill="#fff" fontSize={size} fontWeight={600} letterSpacing="0.02em" dominantBaseline="central">
      <textPath href={href} startOffset={offset}>{children}</textPath>
    </text>
  );
}

/**
 * The brand ribbons. Each ribbon is a sales channel; with `labels`, its name is written along it.
 * `id` keeps gradient and path ids unique when the drawing appears twice on a page.
 */
export function Ribbons({ id, labels = false, className, viewBox = "0 0 1200 800", preserveAspectRatio = "none" }: {
  id: string;
  labels?: boolean;
  className?: string;
  viewBox?: string;
  preserveAspectRatio?: string;
}) {
  const g = (n: string) => `${id}-${n}`;
  return (
    <svg className={className} viewBox={viewBox} preserveAspectRatio={preserveAspectRatio} aria-hidden="true">
      <defs>
        <linearGradient id={g("a")} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF2D2D" />
          <stop offset="28%" stopColor="#FFB000" />
          <stop offset="62%" stopColor="#2F7BFF" />
          <stop offset="100%" stopColor="#8A2BFF" />
        </linearGradient>
        <linearGradient id={g("b")} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2F7BFF" />
          <stop offset="55%" stopColor="#8A2BFF" />
          <stop offset="100%" stopColor="#FFB000" />
        </linearGradient>
        <linearGradient id={g("c")} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF2D2D" />
          <stop offset="40%" stopColor="#FFB000" />
          <stop offset="70%" stopColor="#2F7BFF" />
          <stop offset="100%" stopColor="#8A2BFF" />
        </linearGradient>
      </defs>

      <path id={g("pa")} className="ribbon-draw" pathLength={1} d={first(A.values)} fill="none" stroke={`url(#${g("a")})`} strokeWidth="56" strokeLinecap="round">
        <animate attributeName="d" dur={A.dur} values={A.values} {...SPLINE} />
      </path>
      <path className="ribbon-draw" pathLength={1} d={first(A.hi)} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round" opacity="0.18">
        <animate attributeName="d" dur={A.dur} values={A.hi} {...SPLINE} />
      </path>

      <path id={g("pb")} className="ribbon-draw" pathLength={1} d={first(B.values)} fill="none" stroke={`url(#${g("b")})`} strokeWidth="46" strokeLinecap="round">
        <animate attributeName="d" dur={B.dur} values={B.values} {...SPLINE} />
      </path>
      <path className="ribbon-draw" pathLength={1} d={first(B.hi)} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="5" strokeLinecap="round" opacity="0.14">
        <animate attributeName="d" dur={B.dur} values={B.hi} {...SPLINE} />
      </path>

      <path id={g("pc")} className="ribbon-draw" pathLength={1} d={first(C.values)} fill="none" stroke={`url(#${g("c")})`} strokeWidth={labels ? 30 : 18} strokeLinecap="round" opacity="0.9">
        <animate attributeName="d" dur={C.dur} values={C.values} {...SPLINE} />
      </path>

      {labels && (
        <>
          <Label href={`#${g("pa")}`} offset="27%" size={22}>TikTok</Label>
          <Label href={`#${g("pb")}`} offset="22%" size={21}>Instagram</Label>
          <Label href={`#${g("pc")}`} offset="36%" size={17}>WhatsApp</Label>
        </>
      )}
    </svg>
  );
}

/** Desktop: the ribbons float on the right of the hero. Below lg the hero draws its own, in the flow. */
export function BackgroundDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block">
      <div className="absolute right-[-360px] top-[-140px] h-[920px] w-[920px] xl:right-[-240px]">
        <Ribbons id="desk" className="absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
}
