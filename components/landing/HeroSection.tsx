"use client";

import * as React from "react";
import { TracedPaymentCard } from "@/components/landing/TracedPaymentCard";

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
      <div className="mx-auto grid w-full max-w-6xl items-center px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10 lg:px-8">
        <div className="pt-12 sm:pt-20 lg:pb-36 lg:pt-28">
          <h1 className="text-[min(36px,9.2vw)] font-semibold leading-[1.08] tracking-[-0.03em] text-app-ink sm:text-[56px] sm:leading-[1.06] xl:text-[68px]">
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

        {/* The ribbons (background) run behind this card: many sources, one traced payment. */}
        <div className="relative flex justify-center pb-[120px] pt-[100px] lg:justify-end lg:pb-0 lg:pt-0 xl:pr-16">
          <TracedPaymentCard />
        </div>
      </div>
    </section>
  );
}
