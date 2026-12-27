"use client";

import * as React from "react";

/** Mobile only: one button that slides up once the hero (which has its own button) is scrolled away. */
export function MobileStickyCTA({
  onJoinWaitlist,
}: {
  onJoinWaitlist: () => void;
  onWatchDemo?: () => void;
}) {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={[
        "fixed inset-x-0 bottom-0 z-30 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] transition-all duration-300 md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onJoinWaitlist}
        tabIndex={show ? 0 : -1}
        className="flex h-[52px] w-full items-center justify-center rounded-full bg-app-ink text-[16px] font-medium text-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)] active:scale-[0.99]"
      >
        Join the waitlist
      </button>
    </div>
  );
}
