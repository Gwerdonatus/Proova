"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PlatformIcon, PLATFORMS } from "@/components/landing/PlatformIcon";

/*
 * Why Proova: shown with the real app. The images are the app's own screens
 * (Overview → Top influencers / Top platforms, Revenue → Traced revenue) from a demo
 * shop. The "how" lives in the section above, so it is not repeated here.
 */

function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOn(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={cx("transition-all duration-700 ease-out", on ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center rounded-full border border-black/8 bg-white/72 px-3 py-1 text-[11px] font-semibold text-app-muted backdrop-blur">
      {children}
    </div>
  );
}

function Points({ items }: { items: Array<[string, string]> }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map(([t, d]) => (
        <li key={t} className="flex gap-3">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-app-ink text-white">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <div>
            <div className="text-[15px] font-semibold text-app-ink">{t}</div>
            <div className="mt-0.5 text-[14px] leading-relaxed text-app-muted">{d}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A real app screen, framed like a card on the page. */
function Screen({ src, alt, w, h, className, sizes = "(min-width: 768px) 470px, 100vw" }: { src: string; alt: string; w: number; h: number; className?: string; sizes?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-[22px] border border-black/8 bg-white shadow-[0_24px_60px_-28px_rgba(15,23,42,0.28)]", className)}>
      <Image src={src} alt={alt} width={w} height={h} sizes={sizes} className="block h-auto w-full" />
    </div>
  );
}

const CREATORS = [
  { name: "Tolu", handle: "@tolu.glam", platform: "TikTok" },
  { name: "Bisi", handle: "@bisi.snaps", platform: "Snapchat" },
  { name: "Chioma", handle: "@chiomabeats", platform: "Instagram" },
];

const FOR_YOU = [
  "You pay influencers or run ads",
  "Buyers finish the sale in WhatsApp or DMs",
  "Many pay by bank transfer",
  "You can’t say which post sold",
];

export function OffsiteProofSection() {
  return (
    <section id="why" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      {/* Heading + the platforms Proova links work on */}
      <Reveal className="max-w-3xl">
        <Pill>Why Proova</Pill>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-app-ink md:text-[40px] md:leading-[1.1]">
          Know which creator and which platform actually sold.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-app-muted md:text-base">
          Likes and views don’t pay the bills. Proova shows the money each influencer and each platform brought in, even when the sale closes in WhatsApp
          and the buyer pays by transfer.
        </p>
      </Reveal>

      <Reveal className="mt-7" delay={80}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="text-[12px] font-medium text-app-muted">Links for</span>
          {PLATFORMS.map((p) => (
            <span key={p} className="inline-flex items-center gap-2 text-[13px] font-medium text-app-ink">
              <PlatformIcon name={p} size={26} />
              {p}
            </span>
          ))}
        </div>
      </Reveal>

      {/* 1 — influencers */}
      <div className="mt-14 grid items-center gap-10 md:mt-20 md:grid-cols-2 md:gap-14">
        <Reveal>
          <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-app-muted">Influencer marketing</div>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-app-ink md:text-[28px] md:leading-[1.2]">Pay creators for the sales they bring</h3>
          <Points
            items={[
              ["Each creator gets their own link", "Add them once, then use their link on every post, story or bio."],
              ["See the money each one brings", "Ranked by payments that carry their code, not by views or screenshots."],
              ["Settle payouts with proof", "Show a creator exactly which payments came from their post."],
            ]}
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto max-w-[470px]">
            <div className="mb-3 flex flex-wrap gap-2">
              {CREATORS.map((c) => (
                <div key={c.handle} className="flex items-center gap-2 rounded-full border border-black/8 bg-white py-1.5 pl-1.5 pr-3.5 shadow-[0_6px_18px_-12px_rgba(15,23,42,0.3)]">
                  <PlatformIcon name={c.platform} size={22} />
                  <span className="text-[13px] font-medium text-app-ink">{c.handle}</span>
                </div>
              ))}
            </div>
            <Screen src="/home/app-top-influencers.png" alt="Proova’s Top influencers card: Tolu ₦165,000, Bisi ₦64,000, Chioma ₦52,000" w={940} h={596} />
          </div>
        </Reveal>
      </div>

      {/* 2 — platforms */}
      <div className="mt-16 grid items-center gap-10 md:mt-24 md:grid-cols-2 md:gap-14">
        <Reveal className="md:order-2">
          <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-app-muted">Platforms</div>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-app-ink md:text-[28px] md:leading-[1.2]">Spend where the money comes from</h3>
          <Points
            items={[
              ["One link per platform or post", "TikTok, Instagram, Snapchat, Facebook, YouTube or WhatsApp."],
              ["Ranked by money, not clicks", "Only payments that landed in your account count."],
              ["Move budget with confidence", "Put more behind the platform that sells, cut the one that only gets views."],
            ]}
          />
        </Reveal>
        <Reveal className="md:order-1" delay={120}>
          <div className="mx-auto max-w-[470px]">
            <Screen src="/home/app-top-platforms.png" alt="Proova’s Top platforms card: TikTok ₦177,500, Snapchat ₦64,000, Instagram ₦52,000, WhatsApp ₦39,000" w={940} h={740} />
          </div>
        </Reveal>
      </div>

      {/* 3 — the real payments table */}
      <Reveal className="mt-16 md:mt-24">
        <div className="max-w-3xl">
          <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-app-muted">Every payment</div>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-app-ink md:text-[28px] md:leading-[1.2]">Each transfer, with where it came from</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-app-muted md:text-[15px]">
            Upload your bank statement and Proova matches each payment’s reference to the post, platform and creator behind it.
          </p>
        </div>
        <div className="-mx-4 mt-6 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          <Screen
            src="/home/app-traced-revenue.png"
            alt="Proova’s Traced revenue table: ₦28,000 from Snapchat via Bisi, ₦45,000 from TikTok via Tolu, ₦9,500 from Instagram via Chioma"
            w={1928}
            h={674}
            className="min-w-[680px]"
            sizes="(min-width: 1152px) 1088px, 100vw"
          />
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            ["Matched by reference", "Not by guesswork or last click."],
            ["Refunds come off", "Your net revenue is the real total."],
            ["No code? Not traced yet", "Kept apart, never credited to anyone."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-black/8 bg-white px-4 py-3.5">
              <div className="text-[14px] font-semibold text-app-ink">{t}</div>
              <div className="mt-0.5 text-[13px] text-app-muted">{d}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* 4 — who it is for */}
      <Reveal className="mt-16 md:mt-24">
        <div className="grid gap-8 rounded-[28px] border border-black/8 bg-white p-6 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.3)] sm:p-10 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-12">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-app-muted">Is this you?</div>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {FOR_YOU.map((t) => (
                <li key={t} className="flex items-center gap-2.5 rounded-2xl bg-[#f6f6f6] px-3.5 py-3 text-[14px] text-app-ink">
                  <Check className="h-4 w-4 shrink-0 text-app-ink" strokeWidth={2.5} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-app-ink md:text-[30px] md:leading-[1.15]">Then Proova is built for you.</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-app-muted">Early sellers shape it with us, on their real sales, and talk straight to the founder.</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 rounded-full bg-app-ink px-5 py-3 text-[14px] font-semibold text-white transition hover:opacity-90"
              >
                Join the waitlist <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-[12.5px] text-app-muted">Free to join · Early access</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
