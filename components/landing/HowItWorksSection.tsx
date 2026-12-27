import * as React from "react";

const STEPS = [
  {
    title: "Make a link",
    desc: "One tracking link for each post, ad or creator, on TikTok, Instagram or WhatsApp.",
  },
  {
    title: "Every click gets a code",
    desc: "Each tap gets its own short reference. On WhatsApp it’s already in their message to you.",
  },
  {
    title: "Buyers pay with it",
    desc: "Send your bank details with the reference ready to copy. Paystack carries it automatically.",
  },
  {
    title: "Upload your statement",
    desc: "Drop in a CSV, Excel or PDF. Proova matches every reference to its click.",
  },
] as const;

// Same palette as the hero ribbons, so the line reads as the ribbon arriving.
const RIBBON = "linear-gradient(90deg, #FF2D2D, #FFB000 33%, #2F7BFF 66%, #8A2BFF)";
const RIBBON_V = "linear-gradient(180deg, #FF2D2D, #FFB000 33%, #2F7BFF 66%, #8A2BFF)";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-28 lg:px-8">
      <div className="max-w-[560px]">
        <p className="text-[13px] font-medium text-app-muted">How it works</p>
        <h2 className="mt-3 text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] text-app-ink sm:text-[44px]">
          From click to{" "}
          <em className="font-serif font-normal italic tracking-[-0.01em]">proof.</em>
        </h2>
      </div>

      {/* Desktop: four columns on one line */}
      <div className="relative mt-14 hidden md:block">
        <div className="absolute left-0 right-0 top-[5px] h-[2px] rounded-full opacity-80" style={{ background: RIBBON }} />
        <ol className="relative grid grid-cols-4 gap-10 lg:gap-14">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="block h-3 w-3 rounded-full border-2 border-app-bg bg-app-ink" />
              <div className="mt-7 text-[13px] font-medium tabular-nums text-app-muted">0{i + 1}</div>
              <h3 className="mt-2 text-[19px] font-semibold tracking-[-0.02em] text-app-ink">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-app-muted">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile: vertical list along the line */}
      <div className="relative mt-10 md:hidden">
        <div className="absolute bottom-2 left-[5px] top-2 w-[2px] rounded-full opacity-80" style={{ background: RIBBON_V }} />
        <ol className="space-y-9 pl-8">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="absolute -left-8 top-1.5 block h-3 w-3 rounded-full border-2 border-app-bg bg-app-ink" />
            <div className="text-[13px] font-medium tabular-nums text-app-muted">0{i + 1}</div>
            <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-app-ink">{s.title}</h3>
            <p className="mt-1.5 text-[15px] leading-[1.6] text-app-muted">{s.desc}</p>
          </li>
        ))}
        </ol>
      </div>
    </section>
  );
}
