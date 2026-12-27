"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Plus, VolumeX } from "lucide-react";
import TraceBurst from "@/components/tour/TraceBurst";
import { FAQS, NEEDS } from "./content";

/*
 * Tour page, desktop layout (lg and up). Phones and tablets keep their own layout in page.tsx.
 *
 * Editorial: Archivo at 500 with tight tracking, Archivo Narrow uppercase labels,
 * a soft near-black ink on white and grays (no pure black), Proova colours as accents, hairline rules, square images,
 * outlined buttons paired with a round arrow.
 */

const VIDEO_SRC = "/tour/proova-explainer.mp4";
const PREVIEW_SRC = "/tour/proova-preview.mp4";
const VIDEO_POSTER = "/tour/proova-explainer-poster.jpg";

const SANS = 'var(--font-archivo), "Helvetica Neue", Arial, sans-serif';
const NARROW = 'var(--font-archivo-narrow), var(--font-archivo), "Arial Narrow", sans-serif';

// Palette
const INK = "#1c1c1e"; // soft near-black, never pure black
const CREAM = "#ffffff";

function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

// ── Type ─────────────────────────────────────────────────────────────────────

/** Small uppercase label with a short rule above it. */
function Eyebrow({ children, light, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={className}>
      <div className="h-[2px] w-[110px] bg-gradient-to-r from-[#ff8a3d] via-[#b05cff] to-[#4d5bff]" />
      <div
        className={cx("mt-2.5 text-[11px] font-semibold uppercase tracking-[0.05em]", light ? "text-[#ffffff]/70" : "text-[#1c1c1e]/75")}
        style={{ fontFamily: NARROW }}
      >
        {children}
      </div>
    </div>
  );
}

/** The second half of a headline, set softer. */
function Soft({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <span className={light ? "text-[#ffffff]/45" : "text-[#1c1c1e]/40"}>{children}</span>;
}

function Narrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cx("text-[11px] font-semibold uppercase tracking-[0.05em]", className)} style={{ fontFamily: NARROW }}>
      {children}
    </span>
  );
}

// ── Buttons: outlined box + round arrow ──────────────────────────────────────

function Cta({ href, children, light }: { href: string; children: React.ReactNode; light?: boolean }) {
  const line = light ? "border-[#ffffff]/70 text-[#ffffff]" : "border-[#1c1c1e] text-[#1c1c1e]";
  const fill = light ? "group-hover:bg-[#ffffff] group-hover:text-[#1c1c1e]" : "group-hover:bg-[#1c1c1e] group-hover:text-[#ffffff]";
  return (
    <Link href={href} className="group inline-flex items-center">
      <span className={cx("inline-flex h-11 items-center border px-6 transition-colors duration-300", line, fill)}>
        <Narrow>{children}</Narrow>
      </span>
      <span className={cx("-ml-px grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300", line, fill)}>
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
      </span>
    </Link>
  );
}

// ── Reveal on scroll ─────────────────────────────────────────────────────────

function useInView<T extends Element>() {
  const ref = React.useRef<T>(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setInView(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px 12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cx(
        "transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none",
        inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
        className
      )}
    >
      {children}
    </div>
  );
}

// ── Film ─────────────────────────────────────────────────────────────────────

function Film() {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [mode, setMode] = React.useState<"preview" | "full">("preview");

  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (!v.offsetParent) return; // this layout isn't on screen
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    v.src = PREVIEW_SRC;
    void v.play().catch(() => {});
  }, []);

  const watchWithSound = () => {
    const v = ref.current;
    if (!v) return;
    setMode("full");
    v.loop = false;
    v.muted = false;
    v.src = VIDEO_SRC;
    void v.play().catch(() => {});
  };

  return (
    <figure>
      <div className="relative overflow-hidden bg-[#f2f2f4]">
        <video
          ref={ref}
          className="block aspect-video w-full"
          poster={VIDEO_POSTER}
          preload="none"
          muted
          loop
          playsInline
          controls={mode === "full"}
        >
          Your browser can’t play this video.
        </video>
        {mode === "preview" ? (
          <button type="button" onClick={watchWithSound} className="group absolute inset-0" aria-label="Watch the Proova film from the start, with sound">
            <span className="absolute bottom-8 left-8 inline-flex items-center">
              <span className="inline-flex h-11 items-center border border-[#1c1c1e] bg-[#ffffff]/85 px-6 text-[#1c1c1e] backdrop-blur transition-colors duration-300 group-hover:bg-[#1c1c1e] group-hover:text-[#ffffff]">
                <Narrow>Play with sound</Narrow>
              </span>
              <span className="-ml-px grid h-11 w-11 place-items-center rounded-full border border-[#1c1c1e] bg-[#ffffff]/85 text-[#1c1c1e] backdrop-blur transition-colors duration-300 group-hover:bg-[#1c1c1e] group-hover:text-[#ffffff]">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </span>
            </span>
            <span className="absolute right-8 top-8 inline-flex items-center gap-1.5 bg-[#1c1c1e]/55 px-2.5 py-1.5 text-[#ffffff] backdrop-blur">
              <VolumeX className="h-3 w-3" />
              <Narrow>Muted preview</Narrow>
            </span>
          </button>
        ) : null}
      </div>
      <figcaption className="grid grid-cols-3 items-center border-b border-[#1c1c1e]/15 py-4 text-[#1c1c1e]/70">
        <Narrow>Film · 1:23</Narrow>
        <span className="text-center text-[13px] tabular-nums">
          ₦45,000 <span className="text-[#1c1c1e]/35">→</span> KHK82 <span className="text-[#1c1c1e]/35">→</span> TikTok / Tolu
        </span>
        <span className="flex items-center justify-end gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          <Narrow>Sale traced</Narrow>
        </span>
      </figcaption>
    </figure>
  );
}

// ── The trace: five cards ────────────────────────────────────────────────────

const TRACE: Array<{ t: string; d: string; art: React.ReactNode }> = [
  {
    t: "You make a link",
    d: "One Proova link for each ad, post or creator you pay.",
    art: (
      <div className="bg-[#ffffff] px-6 py-4 text-[20px] tracking-[-0.01em] shadow-[0_20px_40px_-24px_rgba(28,28,30,0.35)]">
        proova.app/t/<span className="text-[#1c1c1e]/40">summer</span>
      </div>
    ),
  },
  {
    t: "Every tap gets a code",
    d: "Each person who taps gets their own short code.",
    art: (
      <div className="flex gap-3 text-[22px] tabular-nums tracking-[0.02em]">
        <span className="bg-[#1c1c1e] px-4 py-2.5 text-[#ffffff]">KHK82</span>
        <span className="border border-[#1c1c1e]/20 px-4 py-2.5 text-[#1c1c1e]/35">7DWAI</span>
        <span className="border border-[#1c1c1e]/10 px-4 py-2.5 text-[#1c1c1e]/20">Q4T1M</span>
      </div>
    ),
  },
  {
    t: "It rides along in the chat",
    d: "On WhatsApp, the code is already in their first message.",
    art: (
      <div className="rounded-[22px] rounded-br-[6px] bg-[#ffffff] px-5 py-3.5 text-[18px] shadow-[0_20px_40px_-24px_rgba(28,28,30,0.35)]">
        Hi, I’m interested, ref <span className="font-semibold">KHK82</span>
      </div>
    ),
  },
  {
    t: "They pay with the code",
    d: "In the transfer note. Paystack card payments trace on their own.",
    art: (
      <div className="text-center">
        <div className="text-[56px] font-medium leading-none tracking-[-0.04em]">₦45,000</div>
        <Narrow className="mt-3 block text-[#1c1c1e]/55">Transfer note · KHK82</Narrow>
      </div>
    ),
  },
  {
    t: "Your statement closes the loop",
    d: "Upload it. Each code is matched to the ad that brought it.",
    art: (
      <div className="w-[300px] bg-[#ffffff] shadow-[0_20px_40px_-24px_rgba(28,28,30,0.35)]">
        {[
          ["KHK82", "TikTok / Tolu", true],
          ["P2Z7R", "Instagram", false],
          ["M9D3X", "WhatsApp", false],
        ].map(([c, s, on]) => (
          <div key={c as string} className="flex items-center justify-between border-b border-[#1c1c1e]/10 px-4 py-2.5 text-[14px] last:border-0">
            <span className="tabular-nums text-[#1c1c1e]/60">{c}</span>
            <span className={cx("flex items-center gap-2", on ? "text-[#1c1c1e]" : "text-[#1c1c1e]/45")}>
              {on ? <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" /> : null}
              {s}
            </span>
          </div>
        ))}
      </div>
    ),
  },
];

// ── Honest counting ──────────────────────────────────────────────────────────

const SPLIT = [
  { n: 72, t: "Traced", d: "Carried a code or paid through Paystack.", c: "#1c1c1e" },
  { n: 12, t: "Assigned by you", d: "You know the source, so you set it.", c: "#8a8a8e" },
  { n: 16, t: "Not traced yet", d: "No code. Visible, never guessed.", c: "#d2d2d7" },
];

function MonthBar() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <div className="flex h-3 gap-1">
        {SPLIT.map((s, k) => (
          <div
            key={s.t}
            className="h-full origin-left transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)]"
            style={{ width: `${s.n}%`, background: s.c, transform: `scaleX(${inView ? 1 : 0})`, transitionDelay: `${k * 140}ms` }}
          />
        ))}
      </div>
      <div className="mt-10 grid grid-cols-3">
        {SPLIT.map((s, k) => (
          <div key={s.t} className={cx("pr-8", k > 0 && "border-l border-[#1c1c1e]/15 pl-8")}>
            <div className="text-[64px] font-medium leading-none tracking-[-0.045em]">
              {s.n}
              <span className="text-[32px] text-[#1c1c1e]/40">%</span>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <span className="h-2 w-2" style={{ background: s.c }} />
              <Narrow>{s.t}</Narrow>
            </div>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#1c1c1e]/60">{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function TourDesktop() {
  return (
    <div className="hidden lg:block" style={{ fontFamily: SANS, color: INK, background: CREAM }}>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#1c1c1e]/12 bg-[#ffffff]/85 backdrop-blur-xl">
        <div className="relative mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-10">
          <nav className="flex border border-[#1c1c1e]/30">
            {[
              ["How it works", "#how-it-works"],
              ["Questions", "#questions"],
              ["Pricing", "/pricing"],
            ].map(([t, h], k) => (
              <a key={t} href={h} className={cx("px-4 py-2.5 transition-colors hover:bg-[#1c1c1e] hover:text-[#ffffff]", k > 0 && "border-l border-[#1c1c1e]/30")}>
                <Narrow>{t}</Narrow>
              </a>
            ))}
          </nav>
          <Link href="/" className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2.5">
            <Image src="/proova.png" alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" priority />
            <span className="text-[20px] uppercase tracking-[0.22em]" style={{ fontVariationSettings: '"wdth" 112' }}>Proova</span>
          </Link>
          <Cta href="/waitlist">Join the waitlist</Cta>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-10 pb-24 pt-20">
        <div className="grid grid-cols-12 items-end gap-10">
          <Reveal className="col-span-8">
            <Eyebrow>How Proova works</Eyebrow>
            <h1 className="mt-10 text-[clamp(64px,6.4vw,96px)] font-medium leading-[0.88] tracking-[-0.042em]">
              Every sale, traced back <Soft>to the ad that made it.</Soft>
            </h1>
          </Reveal>
          <Reveal className="col-span-4 pb-2" delay={120}>
            <p className="max-w-[360px] text-[17px] leading-[1.45] text-[#1c1c1e]/70">
              Views and clicks don’t pay the bills. Proova follows each sale from the tap, through the chat, to the money in your account.
            </p>
            <div className="mt-8">
              <Cta href="/waitlist">Join the waitlist</Cta>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-16" delay={200}>
          <Film />
        </Reveal>
      </section>

      {/* Statement band */}
      <section className="relative isolate overflow-hidden bg-[#1c1c1e] text-[#ffffff]">
        <TraceBurst className="pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto flex min-h-[640px] max-w-[1440px] flex-col items-center justify-center px-10 pb-56 pt-28 text-center">
          <Reveal>
            <Narrow className="text-[#ffffff]/60">Why Proova</Narrow>
            <h2 className="mx-auto mt-6 max-w-[900px] text-[56px] font-medium leading-[0.98] tracking-[-0.025em]">
              Your ads get views. <Soft light>Proova shows which ones get paid.</Soft>
            </h2>
          </Reveal>
        </div>
      </section>

      {/* The trace */}
      <section id="how-it-works" className="scroll-mt-[68px]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2">
          <div className="border-r border-[#1c1c1e]/12 px-10 py-24">
            <div className="sticky top-[132px]">
              <Eyebrow>The trace</Eyebrow>
              <h2 className="mt-8 max-w-[560px] text-[56px] font-medium leading-[0.96] tracking-[-0.025em]">
                One line, from the ad <Soft>to the money.</Soft>
              </h2>
              <p className="mt-8 max-w-[420px] text-[16px] leading-[1.5] text-[#1c1c1e]/65">
                Five moments, one code. Proova follows it from the moment someone taps your ad to the line on your bank statement.
              </p>
              <div className="mt-10">
                <Cta href="/waitlist">Get started</Cta>
              </div>
            </div>
          </div>
          <div className="space-y-4 px-10 py-24">
            {TRACE.map((s, k) => (
              <Reveal key={s.t} className="bg-[#f5f5f7]">
                <div className="grid h-[300px] place-items-center overflow-hidden bg-[#ededf0]">{s.art}</div>
                <div className="px-6 pb-6 pt-5">
                  <h3 className="text-[36px] font-medium leading-none tracking-[-0.02em]">{s.t}</h3>
                  <div className="mt-5 grid grid-cols-2 border-t border-[#1c1c1e]/25 pt-3">
                    <span className="text-[14px] tabular-nums">0{k + 1}</span>
                    <p className="border-l border-[#1c1c1e]/25 pl-3 text-[14px] leading-[1.35]">{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The real app */}
      <section className="border-t border-[#1c1c1e]/12">
        <div className="grid min-h-[820px] grid-cols-2">
          <div className="relative overflow-hidden bg-[#ececef]">
            {/* Scaled so the dashboard's main column (net revenue to top creators) fills the panel */}
            <div className="absolute left-[-35%] top-16 w-[150%] shadow-[0_40px_80px_-40px_rgba(28,28,30,0.45)]">
              <Image
                src="/tour/app-dashboard-desktop.jpg"
                alt="The Proova revenue dashboard for a demo shop: net revenue ₦313,000, top platforms and top creators ranked by money"
                width={2880}
                height={1880}
                sizes="75vw"
                className="block h-auto w-full"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#ececef] to-transparent" />
          </div>
          <div className="flex flex-col justify-between px-10 py-12">
            <div className="flex items-start justify-between">
              <Narrow className="text-[#1c1c1e]/75">The Proova app · Demo shop</Narrow>
              <div className="w-[92px] overflow-hidden border border-[#1c1c1e]/15 bg-white">
                <Image src="/tour/app-dashboard-phone.jpg" alt="The same dashboard on a phone" width={780} height={1560} sizes="92px" className="h-auto w-full" />
              </div>
            </div>
            <Reveal>
              <Eyebrow>What you finally see</Eyebrow>
              <h2 className="mt-8 max-w-[560px] text-[48px] font-medium leading-[0.98] tracking-[-0.025em]">
                Views aren’t sales. <Soft>Now you can tell.</Soft>
              </h2>
              <p className="mt-6 max-w-[460px] text-[16px] leading-[1.5] text-[#1c1c1e]/65">
                Your dashboard ranks platforms and creators by the money they actually brought in. The biggest audience isn’t always the one that sells.
              </p>
              <dl className="mt-12 border-t border-[#1c1c1e]/20">
                {[
                  ["Net revenue this month", "₦313,000"],
                  ["Top platform", "TikTok · ₦177,500"],
                  ["Top creator", "Tolu · ₦165,000"],
                  ["Sales that carried a code", "79%"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between border-b border-[#1c1c1e]/20 py-4">
                    <dt>
                      <Narrow className="text-[#1c1c1e]/65">{k}</Narrow>
                    </dt>
                    <dd className="text-[22px] font-medium tracking-[-0.02em] tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Honest counting */}
      <section className="border-t border-[#1c1c1e]/12 bg-[#f5f5f7]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-10 py-28">
          <Reveal className="col-span-4">
            <Eyebrow>Counted honestly</Eyebrow>
            <h2 className="mt-8 text-[56px] font-medium leading-[0.96] tracking-[-0.025em]">
              Proova never <Soft>guesses.</Soft>
            </h2>
            <p className="mt-8 max-w-[360px] text-[16px] leading-[1.5] text-[#1c1c1e]/65">
              Every payment lands in exactly one place. A smaller number you can trust beats a bigger one you can’t.
            </p>
          </Reveal>
          <Reveal className="col-span-8 pt-[118px]" delay={120}>
            <MonthBar />
            <p className="mt-10 border-t border-[#1c1c1e]/15 pt-4 text-[13px] text-[#1c1c1e]/55">
              Money going out is set aside and never counted as a sale. Proportions are illustrative.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Getting started */}
      <section className="border-t border-[#1c1c1e]/12">
        <div className="mx-auto max-w-[1440px] px-10 py-28">
          <div className="flex items-end justify-between gap-10">
            <Reveal>
              <Eyebrow>Getting started</Eyebrow>
              <h2 className="mt-8 text-[56px] font-medium leading-[0.96] tracking-[-0.025em]">
                Three things. <Soft>That’s all.</Soft>
              </h2>
            </Reveal>
            <Cta href="/waitlist">Join the waitlist</Cta>
          </div>
          <div className="mt-20 grid grid-cols-3 border-t border-[#1c1c1e]">
            {NEEDS.map(([t, d], k) => (
              <Reveal key={t} delay={k * 120} className={cx("pb-4 pt-5", k > 0 ? "border-l border-[#1c1c1e]/15 pl-8 pr-8" : "pr-8")}>
                <span className="inline-block bg-[#1c1c1e] px-1.5 py-0.5 text-[#ffffff]">
                  <Narrow>0{k + 1}</Narrow>
                </span>
                <h3 className="mt-16 text-[32px] font-medium leading-none tracking-[-0.02em]">{t}</h3>
                <p className="mt-4 max-w-[320px] text-[15px] leading-[1.5] text-[#1c1c1e]/65">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section id="questions" className="scroll-mt-[68px] border-t border-[#1c1c1e]/12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-10 py-28">
          <Reveal className="col-span-5">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-8 text-[56px] font-medium leading-[0.96] tracking-[-0.025em]">
              Good <Soft>to know.</Soft>
            </h2>
          </Reveal>
          <div className="col-span-7 border-t border-[#1c1c1e]/25">
            {FAQS.map(([q, a]) => (
              <details key={q} className="group border-b border-[#1c1c1e]/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-8 py-6 marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="text-[24px] font-medium leading-[1.1] tracking-[-0.015em]">{q}</span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#1c1c1e]/40 transition-transform duration-300 group-open:rotate-45">
                    <Plus className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </summary>
                <p className="-mt-1 max-w-[600px] pb-7 text-[16px] leading-[1.55] text-[#1c1c1e]/65">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="bg-[#1c1c1e] text-[#ffffff]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-end gap-10 px-10 py-32">
          <Reveal className="col-span-8">
            <Eyebrow light>Start tracing</Eyebrow>
            <h2 className="mt-10 text-[clamp(64px,6.4vw,96px)] font-medium leading-[0.88] tracking-[-0.042em]">
              Stop guessing. <Soft light>Start knowing.</Soft>
            </h2>
          </Reveal>
          <Reveal className="col-span-4 pb-2" delay={120}>
            <p className="max-w-[360px] text-[17px] leading-[1.45] text-[#ffffff]/65">
              We’re onboarding sellers in small groups and helping each one trace their first sale.
            </p>
            <div className="mt-8 flex items-center gap-8">
              <Cta href="/waitlist" light>
                Join the waitlist
              </Cta>
              <Link href="/pricing" className="text-[#ffffff]/60 underline-offset-4 transition hover:text-[#ffffff] hover:underline">
                <Narrow>See pricing</Narrow>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
