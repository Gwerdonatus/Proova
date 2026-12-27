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
        <div className="pb-[310px] pt-10 sm:pt-16 md:pb-16 md:pt-24 lg:pb-20 lg:pt-28">
          <div className="max-w-[560px]">
            <h1 className="text-balance text-[44px] font-semibold leading-[1.04] tracking-[-0.045em] text-app-ink sm:text-[60px] lg:text-[72px]">
              Know what actually{" "}
              <em className="font-serif font-normal italic tracking-[-0.01em]">
                made you money.
              </em>
            </h1>

            <p className="mt-5 max-w-[30ch] text-[17px] leading-[1.5] text-app-muted sm:mt-6 sm:max-w-[40ch] sm:text-[19px]">
              Every sale traced to the post or ad that brought it, even when it
              closes in WhatsApp.
            </p>

            <div className="mt-8 hidden items-center gap-6 sm:flex">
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
      </div>
    </section>
  );
}
