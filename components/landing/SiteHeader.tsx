"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

export function SiteHeader({
  onWatchDemo,
  onJoinWaitlist,
}: {
  onWatchDemo: () => void;
  onJoinWaitlist: () => void;
}) {
  const scrolled = useScrolled(10);

  return (
    <header
      className={[
        "sticky top-0 z-30 transition-colors duration-200",
        scrolled ? "border-b border-app-border bg-app-bg/85 backdrop-blur" : "border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/proova.png" alt="" width={56} height={56} className="h-7 w-7 object-contain" priority />
          <span className="text-[18px] font-semibold tracking-[-0.03em] text-app-ink">Proova</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <button type="button" onClick={onWatchDemo} className="text-[14px] text-app-muted transition hover:text-app-ink">
            How it works
          </button>
          <Link href="/pricing" className="text-[14px] text-app-muted transition hover:text-app-ink">
            Pricing
          </Link>
          <button
            type="button"
            onClick={onJoinWaitlist}
            className="inline-flex h-9 items-center rounded-full bg-app-ink px-4 text-[14px] font-medium text-white transition hover:bg-black"
          >
            Join waitlist
          </button>
        </nav>
      </div>
    </header>
  );
}
