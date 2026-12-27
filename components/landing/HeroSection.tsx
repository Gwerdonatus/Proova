"use client";

import * as React from "react";

export function HeroSection({
  onJoinWaitlist,
  onWatchDemo,
}: {
  onJoinWaitlist: () => void;
  onWatchDemo: () => void;
  onViewPricing?: () => void;
}) {
  return (
    // Below lg the hero fills exactly one screen; MobileRibbons (page level) run through it from the top edge.
    <section className="relative z-10 min-h-[calc(100svh-4rem)] lg:min-h-0">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="pt-10 sm:pt-20 lg:pb-40 lg:pt-28">
          <h1 className="text-[min(40px,10vw)] font-semibold leading-[1.04] tracking-[-0.025em] text-app-ink sm:text-[60px] sm:leading-[1.02] xl:text-[76px]">
            <span className="block whitespace-nowrap">Know what actually</span>
            <span className="block whitespace-nowrap">made you money.</span>
          </h1>

          <p className="mt-4 max-w-[34ch] text-pretty text-[17px] leading-[1.5] text-app-muted sm:mt-5 sm:max-w-[42ch] sm:text-[19px]">
            Every sale traced to the post or ad that brought it, even when it closes in WhatsApp.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-7">
            <button
              type="button"
              onClick={onJoinWaitlist}
              className="inline-flex h-[52px] w-full items-center justify-center rounded-full bg-app-ink px-6 text-[16px] font-medium text-white transition hover:bg-black active:scale-[0.99] sm:h-12 sm:w-auto sm:text-[15px]"
            >
              Join the waitlist
            </button>
            <button
              type="button"
              onClick={onWatchDemo}
              className="hidden text-[15px] font-medium text-app-ink underline decoration-black/20 underline-offset-[6px] transition hover:decoration-black/60 sm:inline"
            >
              See how it works
            </button>
          </div>
          <p id="hero-cta-end" className="mt-3 text-center text-[13px] text-app-muted sm:mt-4 sm:text-left">Free to join · Early access for sellers</p>
        </div>
      </div>

    </section>
  );
}
