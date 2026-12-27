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
    <section className="relative z-10">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="pb-[370px] pt-12 sm:pb-[420px] sm:pt-20 lg:pb-40 lg:pt-28">
          <h1 className="text-[min(40px,10vw)] font-semibold leading-[1.04] tracking-[-0.025em] text-app-ink sm:text-[60px] sm:leading-[1.02] xl:text-[76px]">
            <span className="block whitespace-nowrap">Know what actually</span>
            <span className="block whitespace-nowrap">made you money.</span>
          </h1>

          <p className="mt-5 max-w-[34ch] text-pretty sm:max-w-[42ch] text-[17px] leading-[1.55] text-app-muted sm:text-[19px]">
            Every sale traced to the post or ad that brought it, even when it closes in WhatsApp.
          </p>

          <div className="mt-8 hidden items-center gap-7 sm:flex">
            <button
              type="button"
              onClick={onJoinWaitlist}
              className="inline-flex h-12 items-center justify-center rounded-full bg-app-ink px-6 text-[15px] font-medium text-white transition hover:bg-black active:scale-[0.99]"
            >
              Join the waitlist
            </button>
            <button
              type="button"
              onClick={onWatchDemo}
              className="text-[15px] font-medium text-app-ink underline decoration-black/20 underline-offset-[6px] transition hover:decoration-black/60"
            >
              See how it works
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
