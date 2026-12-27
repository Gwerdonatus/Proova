import * as React from "react";

export default function AuthRibbonBg() {
  // Unique ids so several ribbons can share a page without borrowing each other's gradients.
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Soft ambient base */}
      <div className="absolute left-1/2 top-1/2 h-[850px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/18 blur-3xl" />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id={`${uid}glowTight`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id={`${uid}brightA`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF2D2D" />
            <stop offset="28%" stopColor="#FFB000" />
            <stop offset="62%" stopColor="#2F7BFF" />
            <stop offset="100%" stopColor="#8A2BFF" />
          </linearGradient>

          <linearGradient id={`${uid}brightB`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#2F7BFF" />
            <stop offset="55%" stopColor="#8A2BFF" />
            <stop offset="100%" stopColor="#FFB000" />
          </linearGradient>

          <linearGradient id={`${uid}fadedC`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF2D2D" stopOpacity="0.45" />
            <stop offset="40%" stopColor="#FFB000" stopOpacity="0.40" />
            <stop offset="70%" stopColor="#2F7BFF" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#8A2BFF" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Ribbon A */}
        <path
          fill="none"
          stroke={`url(#${uid}brightA)`}
          strokeWidth="56"
          strokeLinecap="round"
          filter={`url(#${uid}glowTight)`}
          opacity="0.95"
        >
          <animate
            attributeName="d"
            dur="10s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            values="
              M-220,710 C 60,640 240,780 420,660 C 600,540 700,380 860,340 C 1030,300 1120,190 1320,120;
              M-220,700 C 70,655 230,770 420,650 C 610,525 690,395 860,350 C 1045,310 1110,205 1320,130;
              M-220,710 C 60,640 240,780 420,660 C 600,540 700,380 860,340 C 1030,300 1120,190 1320,120
            "
          />
        </path>

        {/* A highlight */}
        <path fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round" opacity="0.22">
          <animate
            attributeName="d"
            dur="10s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            values="
              M-220,698 C 60,628 240,768 420,648 C 600,528 700,368 860,328 C 1030,288 1120,178 1320,108;
              M-220,690 C 70,640 230,758 420,640 C 610,515 690,382 860,336 C 1045,296 1110,192 1320,116;
              M-220,698 C 60,628 240,768 420,648 C 600,528 700,368 860,328 C 1030,288 1120,178 1320,108
            "
          />
        </path>

        {/* Ribbon B */}
        <path
          fill="none"
          stroke={`url(#${uid}brightB)`}
          strokeWidth="46"
          strokeLinecap="round"
          filter={`url(#${uid}glowTight)`}
          opacity="0.92"
        >
          <animate
            attributeName="d"
            dur="12s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            values="
              M-240,340 C 40,410 220,290 420,350 C 610,420 700,510 860,450 C 1040,380 1120,510 1320,460;
              M-240,330 C 55,420 210,300 420,342 C 625,410 690,520 860,458 C 1055,390 1110,500 1320,450;
              M-240,340 C 40,410 220,290 420,350 C 610,420 700,510 860,450 C 1040,380 1120,510 1320,460
            "
          />
        </path>

        {/* B highlight */}
        <path fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="5" strokeLinecap="round" opacity="0.18">
          <animate
            attributeName="d"
            dur="12s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            values="
              M-240,330 C 40,400 220,280 420,340 C 610,410 700,500 860,440 C 1040,370 1120,500 1320,450;
              M-240,322 C 55,410 210,290 420,334 C 625,400 690,510 860,446 C 1055,380 1110,492 1320,444;
              M-240,330 C 40,400 220,280 420,340 C 610,410 700,500 860,440 C 1040,370 1120,500 1320,450
            "
          />
        </path>

        {/* Ribbon C */}
        <path
          fill="none"
          stroke={`url(#${uid}fadedC)`}
          strokeWidth="28"
          strokeLinecap="round"
          filter={`url(#${uid}glowTight)`}
          opacity="0.35"
        >
          <animate
            attributeName="d"
            dur="14s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            values="
              M-260,560 C 80,520 260,650 460,560 C 660,470 780,380 980,360 C 1120,350 1220,300 1320,270;
              M-260,552 C 95,530 250,640 460,552 C 675,480 770,390 980,368 C 1135,358 1210,310 1320,276;
              M-260,560 C 80,520 260,650 460,560 C 660,470 780,380 980,360 C 1120,350 1220,300 1320,270
            "
          />
        </path>

        <style>
          {`
            @media (prefers-reduced-motion: reduce) {
              animate { display: none !important; }
            }
          `}
        </style>
      </svg>
    </div>
  );
}