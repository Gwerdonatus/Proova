"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play, VolumeX } from "lucide-react";
import AuthRibbonBg from "@/components/landing/AuthRibbonBg";

/*
 * Tour page. Built around one idea: the thread — a single line from an ad to the
 * money in your account. Monochrome, SF type, one italic serif accent, mono labels.
 */

const VIDEO_SRC = "/tour/proova-explainer.mp4"; // full film with sound, fetched only on "Play with sound"
const PREVIEW_SRC = "/tour/proova-preview.mp4"; // 14s silent loop, ~300 KB
const VIDEO_POSTER = "/tour/proova-explainer-poster.jpg";

const SANS =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", var(--font-sans), Helvetica, Arial, sans-serif';
const MONO = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace';

function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

/** Italic serif accent word. */
function Em({ children }: { children: React.ReactNode }) {
  return <em className="font-[family-name:var(--font-accent)] font-normal italic tracking-[-0.01em]">{children}</em>;
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("text-[11px] uppercase tracking-[0.14em] text-[#8a8a8e]", className)} style={{ fontFamily: MONO }}>
      {children}
    </div>
  );
}

function useInView<T extends Element>(threshold = 0.2) {
  const ref = React.useRef<T>(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setInView(true);
    // Start a little before the element scrolls into view, so it is already there when you arrive.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold, rootMargin: "0px 0px 15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cx(
        "transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none",
        inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
        className
      )}
    >
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Desktop ribbon: two strands, no live blur. It draws in once, then drifts on the GPU.
// ─────────────────────────────────────────────────────────────────────────────

const MAIN_PATH = "M -140 925 C 240 900 520 830 760 715 S 1180 400 1580 250";
const FAINT_PATH = "M -140 870 C 300 885 640 850 920 755 S 1320 520 1580 430";

function LightRibbon() {
  return (
    <div className="tour-ribbon absolute inset-0">
      <svg className="h-full w-full" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id="tour-rb-main" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FF3B30" stopOpacity="0" />
            <stop offset="0.12" stopColor="#FF3B30" stopOpacity="0.85" />
            <stop offset="0.3" stopColor="#FFB000" />
            <stop offset="0.66" stopColor="#2F7BFF" />
            <stop offset="1" stopColor="#8A2BFF" />
          </linearGradient>
          <linearGradient id="tour-rb-faint" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#8A2BFF" stopOpacity="0" />
            <stop offset="0.45" stopColor="#8A2BFF" stopOpacity="0.5" />
            <stop offset="1" stopColor="#2F7BFF" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path className="tour-ribbon-draw" d={FAINT_PATH} pathLength={1} fill="none" stroke="url(#tour-rb-faint)" strokeWidth="16" strokeLinecap="round" />
        <path className="tour-ribbon-draw" d={MAIN_PATH} pathLength={1} fill="none" stroke="url(#tour-rb-main)" strokeWidth="42" strokeLinecap="round" />
        <path className="tour-ribbon-draw" d={MAIN_PATH} pathLength={1} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.35" transform="translate(0 -9)" />
      </svg>
      <style>{`
        .tour-ribbon { will-change: transform; animation: tourRibbonDrift 16s ease-in-out infinite; }
        .tour-ribbon-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: tourRibbonDraw 1.6s cubic-bezier(.65,0,.35,1) .15s forwards; }
        @keyframes tourRibbonDraw { to { stroke-dashoffset: 0; } }
        @keyframes tourRibbonDrift {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-1.2%, 1.4%, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .tour-ribbon { animation: none; }
          .tour-ribbon-draw { animation: none; stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Film
// ─────────────────────────────────────────────────────────────────────────────

function Film() {
  const ref = React.useRef<HTMLVideoElement>(null);
  // "preview" = silent loop on page load; "full" = the user chose to watch with sound.
  const [mode, setMode] = React.useState<"preview" | "full">("preview");

  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    // Respect reduced-motion: no autoplay, the poster stays.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    void v.play().catch(() => {});
  }, []);

  const watchWithSound = () => {
    const v = ref.current;
    if (!v) return;
    setMode("full");
    v.loop = false;
    v.muted = false;
    v.src = VIDEO_SRC; // starts the full film from the beginning
    void v.play().catch(() => {});
  };

  return (
    <figure className="relative">
      <div className="relative overflow-hidden rounded-[20px] bg-[#f2f2f4] shadow-[0_1px_0_rgba(0,0,0,0.04),0_40px_80px_-30px_rgba(0,0,0,0.25)] ring-1 ring-black/[0.06]">
        <video
          ref={ref}
          className="block aspect-video w-full"
          src={PREVIEW_SRC}
          poster={VIDEO_POSTER}
          preload="auto"
          muted
          loop
          autoPlay
          playsInline
          controls={mode === "full"}
        >
          Your browser can’t play this video.
        </video>
        {mode === "preview" ? (
          <button type="button" onClick={watchWithSound} className="group absolute inset-0" aria-label="Watch the Proova film from the start, with sound">
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-full bg-white/90 py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-[#111] shadow-lg ring-1 ring-black/5 backdrop-blur transition duration-500 group-hover:scale-[1.04] sm:bottom-6 sm:left-6">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#111] sm:h-9 sm:w-9">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-white text-white" />
              </span>
              Play with sound
            </span>
            <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[11px] text-white backdrop-blur sm:right-6 sm:top-6" style={{ fontFamily: MONO }}>
              <VolumeX className="h-3 w-3" /> MUTED PREVIEW
            </span>
          </button>
        ) : null}
      </div>

      {/* Receipt chip */}
      <div className="absolute -bottom-6 right-4 hidden rounded-[14px] bg-white px-4 py-3 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.25)] ring-1 ring-black/[0.06] sm:block lg:-right-6">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#8a8a8e]" style={{ fontFamily: MONO }}>Sale traced</span>
        </div>
        <div className="mt-1.5 text-[13.5px] text-[#111]" style={{ fontFamily: MONO }}>
          ₦45,000 <span className="text-[#b0b0b5]">→</span> KHK82 <span className="text-[#b0b0b5]">→</span> TikTok / Tolu
        </div>
      </div>

      <figcaption className="mt-4 flex items-center justify-between sm:mt-5">
        <Label>Film · 1:23</Label>
      </figcaption>
    </figure>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// The trace: five moments on one line
// ─────────────────────────────────────────────────────────────────────────────

function Mini({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[72px] w-full lg:h-[92px] items-center justify-center rounded-[14px] bg-white ring-1 ring-black/[0.06]">
      {children}
    </div>
  );
}

const TRACE = [
  {
    k: "Ad",
    t: "You make a link",
    d: "One Proova link for each ad, post or creator you pay.",
    art: (
      <div className="text-[12px] text-[#111]" style={{ fontFamily: MONO }}>
        proova.app/t/<span className="text-[#8a8a8e]">summer</span>
      </div>
    ),
  },
  {
    k: "Tap",
    t: "Every tap gets a code",
    d: "Each person who taps gets their own short code.",
    art: (
      <div className="flex gap-1.5" style={{ fontFamily: MONO }}>
        <span className="rounded-md bg-[#111] px-2 py-1 text-[11.5px] text-white">KHK82</span>
        <span className="rounded-md px-2 py-1 text-[11.5px] text-[#b0b0b5] ring-1 ring-black/[0.08]">7DWAI</span>
      </div>
    ),
  },
  {
    k: "Message",
    t: "It rides along in the chat",
    d: "On WhatsApp, the code is already in their first message.",
    art: (
      <div className="rounded-2xl rounded-br-md bg-[#f2f2f4] px-3 py-1.5 text-[12px] text-[#111]">
        Hi, I’m interested, ref <span style={{ fontFamily: MONO }}>KHK82</span>
      </div>
    ),
  },
  {
    k: "Payment",
    t: "They pay with the code",
    d: "In the transfer note. Paystack card payments trace on their own.",
    art: (
      <div className="text-center">
        <div className="text-[18px] font-medium tracking-[-0.02em] text-[#111]">₦45,000</div>
        <div className="mt-0.5 text-[10.5px] text-[#8a8a8e]" style={{ fontFamily: MONO }}>NOTE · KHK82</div>
      </div>
    ),
  },
  {
    k: "Statement",
    t: "Your statement closes the loop",
    d: "Upload it. Each code is matched to the ad that brought it.",
    art: (
      <div className="flex items-center gap-2 text-[12px] text-[#111]">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span style={{ fontFamily: MONO }}>TikTok / Tolu</span>
      </div>
    ),
  },
];

function Trace() {
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className="relative">
      {/* Desktop: horizontal thread */}
      <div className="pointer-events-none absolute left-[10%] right-[10%] top-[5px] hidden h-px bg-black/[0.08] lg:block">
        <div
          className="h-px origin-left bg-[#111] transition-transform duration-[1300ms] ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none"
          style={{ transform: `scaleX(${inView ? 1 : 0})` }}
        />
      </div>
      {/* Mobile: vertical thread */}
      <div className="pointer-events-none absolute bottom-6 left-[5px] top-[5px] w-px bg-black/[0.08] lg:hidden">
        <div
          className="w-px origin-top bg-[#111] transition-transform duration-[1300ms] ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none"
          style={{ height: "100%", transform: `scaleY(${inView ? 1 : 0})` }}
        />
      </div>

      <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
        {TRACE.map((s, k) => (
          <li key={s.k} className="relative pl-8 lg:pl-0 lg:text-center">
            <span
              className={cx(
                "absolute left-0 top-0 h-[11px] w-[11px] rounded-full border border-[#111] bg-white transition-colors duration-500 lg:left-1/2 lg:-translate-x-1/2",
                inView && "bg-[#111]"
              )}
              style={{ transitionDelay: `${120 + k * 200}ms` }}
            />
            <Label className="lg:mt-7">0{k + 1} — {s.k}</Label>
            <div
              className={cx("mt-4 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none", inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}
              style={{ transitionDelay: `${120 + k * 200}ms` }}
            >
              <Mini>{s.art}</Mini>
              <div className="mt-5 text-[15px] font-medium tracking-[-0.01em] text-[#111]">{s.t}</div>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#6e6e73] lg:mx-auto lg:max-w-[220px]">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// The real app: dashboard on a laptop-sized window and on a phone
// ─────────────────────────────────────────────────────────────────────────────

function AppShowcase() {
  return (
    <div className="relative pb-[68%] pr-[4%] sm:pb-[7%] sm:pr-[8%]">
      {/* Browser window */}
      <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_50px_100px_-40px_rgba(0,0,0,0.35),0_0_0_1px_rgba(0,0,0,0.06)] sm:rounded-[18px]">
        <div className="flex h-7 items-center gap-1.5 border-b border-black/[0.06] bg-[#f6f6f6] px-3 sm:h-9 sm:px-4">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57] sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e] sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#28c840] sm:h-2.5 sm:w-2.5" />
          <span className="mx-auto hidden rounded-md bg-white px-10 py-0.5 text-[11px] text-[#8a8a8e] ring-1 ring-black/[0.05] sm:block">proova.app/dashboard</span>
        </div>
        <Image
          src="/tour/app-dashboard-desktop.jpg"
          alt="Proova revenue dashboard: net revenue ₦313,000, 79% of sales carried a code, top platforms TikTok, Instagram and WhatsApp, top creators Tolu and Chioma"
          width={2880}
          height={1880}
          sizes="(min-width: 1200px) 1000px, 92vw"
          className="block h-auto w-full"
        />
      </div>

      {/* Phone */}
      <div className="absolute bottom-0 right-[6%] w-[54%] sm:right-0 sm:w-[24%]">
        <div className="rounded-[22px] bg-[#111] p-[5px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)] sm:rounded-[34px] sm:p-[7px]">
          <div className="overflow-hidden rounded-[18px] bg-white sm:rounded-[28px]">
            <Image
              src="/tour/app-dashboard-phone.jpg"
              alt="The same dashboard on a phone: TikTok ₦177,500, Instagram ₦52,000, WhatsApp ₦39,000; Tolu ₦165,000, Chioma ₦52,000"
              width={780}
              height={1560}
              sizes="(min-width: 1200px) 240px, (min-width: 640px) 24vw, 54vw"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// A month, counted honestly
// ─────────────────────────────────────────────────────────────────────────────

const SPLIT = [
  { t: "Traced", d: "Carried a code or paid through Paystack.", w: 72, c: "#111111" },
  { t: "Assigned by you", d: "You know the source, so you set it.", w: 12, c: "#8a8a8e" },
  { t: "Not traced yet", d: "No code. Visible, never guessed.", w: 16, c: "#d2d2d7" },
];

function MonthBar() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref}>
      <div className="flex h-14 gap-1 overflow-hidden rounded-[12px] sm:h-16">
        {SPLIT.map((s, k) => (
          <div
            key={s.t}
            className="h-full origin-left transition-transform duration-[800ms] ease-[cubic-bezier(.16,1,.3,1)] first:rounded-l-[12px] last:rounded-r-[12px]"
            style={{ width: `${s.w}%`, background: s.c, transform: `scaleX(${inView ? 1 : 0})`, transitionDelay: `${k * 120}ms` }}
          />
        ))}
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {SPLIT.map((s) => (
          <div key={s.t} className="border-t border-black/[0.08] pt-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: s.c }} />
              <span className="text-[14px] font-medium text-[#111]">{s.t}</span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6e6e73]">{s.d}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[12.5px] text-[#8a8a8e]">Money going out is set aside and never counted as a sale. Proportions are illustrative.</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

const NEEDS = [
  ["A link to share", "In an ad, a post, a bio or a creator’s caption. No website needed."],
  ["Your bank details", "Saved once, included in every payment request you send."],
  ["A statement export", "CSV, Excel or PDF from your banking app. No bank login, ever."],
];

const FAQS = [
  ["Will my customers really add the code?", "On WhatsApp it’s already in their first message, and your payment request asks for it so you can confirm their order fast. Proova shows how many sales carried a code each month, so you know how complete the picture is."],
  ["How is this different from my ads dashboard?", "Ad dashboards stop at the click. Proova starts from the money in your account and works back to the ad that brought it."],
  ["Do I need a website?", "No. A Proova link can open a WhatsApp chat with you directly, or send people to your store if you have one."],
  ["Where is Proova available?", "For sellers in Nigeria, the US, the UK and the eurozone, each account in its own currency. Nothing is converted. Everywhere else, join the waitlist."],
];

export default function TourPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#fbfbfa] text-[#111] antialiased" style={{ fontFamily: SANS }}>
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-[#fbfbfa]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2 text-[14px] font-medium tracking-[-0.01em]">
            <Image src="/proova.png" alt="" width={20} height={20} className="h-5 w-5 object-contain" priority />
            Proova
          </Link>
          <nav className="hidden items-center gap-8 text-[13px] text-[#6e6e73] md:flex">
            <a href="#trace" className="transition hover:text-[#111]">How it works</a>
            <a href="#faq" className="transition hover:text-[#111]">FAQ</a>
            <Link href="/pricing" className="transition hover:text-[#111]">Pricing</Link>
          </nav>
          <Link href="/waitlist" className="group inline-flex items-center gap-1 text-[13px] font-medium">
            Join the waitlist
            <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </header>

      {/* Desktop: the ribbon flows out of the hero and fades into the next section */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[max(960px,calc(100vh+140px))] overflow-hidden lg:block">
        <LightRibbon />
      </div>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        {/* The ribbon from the film, flowing behind the hero */}
        <div aria-hidden className="absolute inset-0 -z-10 opacity-50 sm:opacity-100 lg:hidden">
          <AuthRibbonBg />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(closest-side,rgba(251,251,250,0.96)_40%,rgba(251,251,250,0.6)_75%,transparent)] [background-position:12%_45%] [background-repeat:no-repeat] [background-size:min(860px,170vw)_min(620px,150vw)] lg:hidden" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#fbfbfa] to-transparent lg:hidden" />
        <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-14 sm:px-8 sm:pb-32 sm:pt-20 lg:flex lg:min-h-[max(760px,calc(100vh-56px))] lg:items-center lg:py-24">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:gap-14">
          {/* Same type as the home hero: Bricolage Grotesque, SemiBold, tight. */}
          <Reveal className="font-sans">
            <Label>How Proova works</Label>
            <h1 className="mt-6 text-[min(40px,10vw)] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[56px] sm:leading-[1.02] lg:text-[54px] xl:text-[60px]">
              <span className="lg:block lg:whitespace-nowrap">Every sale, traced </span>
              <span className="lg:block lg:whitespace-nowrap">back to the ad </span>
              <span className="lg:block lg:whitespace-nowrap">that made it.</span>
            </h1>
            <p className="mt-5 max-w-[440px] text-[17px] leading-[1.55] text-[#6e6e73] sm:text-[19px]">
              Views and clicks don’t pay the bills. Proova follows each sale from the tap, through the chat, to the money in your account.
            </p>
            <div className="mt-9 flex items-center gap-6">
              <Link href="/waitlist" className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#111] px-6 text-[15px] font-medium text-white transition hover:bg-black">
                Join the waitlist
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <a href="#trace" className="text-[15px] font-medium text-[#111] underline decoration-black/20 underline-offset-[6px] transition hover:decoration-black/60">See the trace</a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Film />
          </Reveal>
        </div>
        </div>
      </section>

      {/* The trace */}
      <section id="trace" className="scroll-mt-14 border-t border-black/[0.06] bg-[#f4f4f2]">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
          <Reveal className="mx-auto max-w-[760px] text-center">
            <Label>The trace</Label>
            <h2 className="mt-5 text-[34px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
              One line, from the ad <Em>to the money.</Em>
            </h2>
          </Reveal>
          <div className="mt-16 sm:mt-20">
            <Trace />
          </div>
        </div>
      </section>

      {/* The real app */}
      <section className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <Label>What you finally see</Label>
            <h2 className="mt-5 text-[34px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
              Views aren’t sales. <Em>Now you can tell.</Em>
            </h2>
          </div>
          <p className="max-w-[460px] text-[16px] leading-[1.6] text-[#6e6e73]">
            Your dashboard ranks platforms and creators by the money they actually brought in, on your laptop and on your phone. The biggest audience isn’t always the one that sells.
          </p>
        </Reveal>
        <Reveal delay={150} className="mt-14 sm:mt-20">
          <AppShowcase />
          <p className="mt-6 text-[12px] text-[#8a8a8e]" style={{ fontFamily: MONO }}>THE PROOVA APP · DEMO SHOP</p>
        </Reveal>
      </section>

      {/* Honest counting */}
      <section className="border-t border-black/[0.06]">
        <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
            <Reveal>
              <Label>Counted honestly</Label>
              <h2 className="mt-5 text-[34px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Proova never <Em>guesses.</Em>
              </h2>
              <p className="mt-5 max-w-[380px] text-[16px] leading-[1.6] text-[#6e6e73]">
                Every payment lands in exactly one place. A smaller number you can trust beats a bigger one you can’t.
              </p>
            </Reveal>
            <Reveal delay={150} className="lg:pt-4">
              <MonthBar />
            </Reveal>
          </div>
        </div>
      </section>

      {/* What you need */}
      <section className="border-t border-black/[0.06] bg-[#f4f4f2]">
        <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-28">
          <Reveal>
            <Label>Getting started</Label>
            <h2 className="mt-5 text-[34px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
              Three things. <Em>That’s all.</Em>
            </h2>
          </Reveal>
          <div className="mt-14 grid border-t border-black/[0.08] sm:grid-cols-3">
            {NEEDS.map(([t, d], k) => (
              <Reveal key={t} delay={k * 120} className={cx("py-8 sm:pr-10", k > 0 && "border-t border-black/[0.08] sm:border-l sm:border-t-0 sm:pl-10")}>
                <div className="text-[13px] text-[#8a8a8e]" style={{ fontFamily: MONO }}>0{k + 1}</div>
                <div className="mt-4 text-[17px] font-medium tracking-[-0.01em]">{t}</div>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#6e6e73]">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-14 border-t border-black/[0.06]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal>
            <Label>Questions</Label>
            <h2 className="mt-5 text-[34px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
              Good to <Em>know.</Em>
            </h2>
          </Reveal>
          <div className="border-t border-black/[0.08]">
            {FAQS.map(([q, a]) => (
              <details key={q} className="group border-b border-black/[0.08] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[16px] font-medium tracking-[-0.01em] marker:hidden">
                  {q}
                  <span className="relative h-3 w-3 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-3 bg-[#111]" />
                    <span className="absolute left-1/2 top-0 h-3 w-px bg-[#111] transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="mt-3 max-w-[560px] text-[14.5px] leading-[1.65] text-[#6e6e73]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="border-t border-black/[0.06] bg-[#111] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-28 text-center sm:px-8 sm:py-36">
          <Reveal>
            <h2 className="mx-auto max-w-[980px] text-[40px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[64px]">
              Stop guessing. <Em>Start knowing.</Em>
            </h2>
            <p className="mx-auto mt-6 max-w-[440px] text-[16px] leading-[1.6] text-white/60">
              We’re onboarding sellers in small groups and helping each one trace their first sale.
            </p>
            <div className="mt-10 flex items-center justify-center gap-6">
              <Link href="/waitlist" className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-medium text-[#111] transition hover:bg-white/90">
                Join the waitlist
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link href="/pricing" className="text-[14px] text-white/60 transition hover:text-white">See pricing</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
