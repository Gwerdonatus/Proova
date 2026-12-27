"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

/*
 * Tour page. Leads with the explainer video, then restates it in the video's own
 * visual language: #f5f5f7 canvas, Outfit headlines with the ribbon-gradient
 * underline, and floating white cards drawn in CSS (no app screenshots).
 */

const VIDEO_SRC = "/tour/proova-explainer.mp4";
const VIDEO_POSTER = "/tour/proova-explainer-poster.jpg";

const APPLE_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", var(--font-inter), Inter, Helvetica, Arial, sans-serif';

function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

/** A word underlined with the ribbon gradient, like the video. */
function U({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function Display({ as: Tag = "h2", className, children }: { as?: "h1" | "h2" | "h3"; className?: string; children: React.ReactNode }) {
  return (
    <Tag className={cx("font-semibold tracking-[-0.015em] text-[#1d1d1f]", className)}>
      {children}
    </Tag>
  );
}

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cx("rounded-2xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04]", className)}>{children}</div>;
}

/** Fades content up once it scrolls into view. */
function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cx("transition-all duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none", shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100", className)}
    >
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Video
// ─────────────────────────────────────────────────────────────────────────────

function ExplainerVideo() {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [started, setStarted] = React.useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.muted = false;
    void v.play();
  };

  return (
    <div className="relative overflow-hidden rounded-[22px] bg-[#f5f5f7] shadow-[0_30px_90px_rgba(0,0,0,0.14)] ring-1 ring-black/[0.06] sm:rounded-[30px]">
      <video
        ref={ref}
        className="block aspect-video w-full"
        src={VIDEO_SRC}
        poster={VIDEO_POSTER}
        preload="metadata"
        playsInline
        controls={started}
        onPlay={() => setStarted(true)}
      >
        Your browser can’t play this video.
      </video>
      {!started ? (
        <button type="button" onClick={play} className="group absolute inset-0" aria-label="Play the Proova video, 1 minute 23 seconds">
          <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#1d1d1f]/90 py-1.5 pl-1.5 pr-4 text-white shadow-xl backdrop-blur transition duration-300 group-hover:scale-[1.04] group-hover:bg-black sm:bottom-7 sm:left-7 sm:gap-3 sm:py-2.5 sm:pl-2.5 sm:pr-6">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white sm:h-10 sm:w-10">
              <svg width="14" height="16" viewBox="0 0 18 20" aria-hidden>
                <path d="M2 1.5v17L16.5 10 2 1.5z" fill="#1d1d1f" />
              </svg>
            </span>
            <span className="text-[13px] font-medium sm:text-[15px]">Watch the film <span className="text-white/60">· 1:23</span></span>
          </span>
        </button>
      ) : null}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Illustrations: small floating cards in the style of the video
// ─────────────────────────────────────────────────────────────────────────────

function Dot({ c }: { c: string }) {
  return <span className="inline-block h-2 w-2 rounded-full" style={{ background: c }} />;
}

function ArtLink() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <Card className="p-5">
        <div className="text-[11px] font-medium uppercase tracking-wider text-[#86868b]">New tracking link</div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            ["Instagram", "#86868b", true],
            ["TikTok", "#86868b", false],
            ["Facebook", "#86868b", false],
            ["WhatsApp", "#86868b", false],
          ].map(([n, c, on]) => (
            <span key={n as string} className={cx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium", on ? "bg-[#1d1d1f] text-white" : "bg-[#f5f5f7] text-[#1d1d1f]")}>
              <Dot c={c as string} />
              {n}
            </span>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-[#f5f5f7] px-3 py-2.5 font-mono text-[13px] text-[#1d1d1f]">proova.app/t/summer-sale</div>
        <div className="mt-2 text-[12px] text-[#86868b]">Instagram ad · Summer sale</div>
      </Card>
    </div>
  );
}

function ArtCode() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div className="mb-4 flex justify-center gap-2">
        {["KHK82", "7DWAI", "TSR8X"].map((c, k) => (
          <span key={c} className={cx("rounded-lg px-2.5 py-1 font-mono text-[12px] font-semibold", k === 0 ? "bg-[#1d1d1f] text-white" : "bg-white text-[#86868b] ring-1 ring-black/5")}>
            {c}
          </span>
        ))}
      </div>
      <Card className="p-4">
        <div className="flex items-center gap-2 border-b border-black/5 pb-3">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e8e8ed] text-[11px] font-semibold text-[#1d1d1f]">Y</span>
          <div className="text-[13px] font-semibold text-[#1d1d1f]">Your Store</div>
        </div>
        <div className="mt-4 flex justify-end">
          <div className="rounded-2xl rounded-br-md bg-[#f5f5f7] px-3.5 py-2 text-[14px] text-[#1d1d1f]">
            Hi, I’m interested, ref <span className="rounded bg-[#1d1d1f] px-1.5 py-0.5 font-mono text-[12px] font-bold text-white">KHK82</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ArtPay() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <Card className="p-5">
        <div className="text-[11px] font-medium uppercase tracking-wider text-[#86868b]">Bank transfer</div>
        <div className="mt-3 text-[32px] font-semibold tracking-tight text-[#1d1d1f]">₦45,000</div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#f5f5f7] px-3 py-2.5">
          <span className="text-[12px] text-[#6e6e73]">Note</span>
          <span className="font-mono text-[13px] font-semibold text-[#1d1d1f]">KHK82</span>
        </div>
        <div className="mt-4 flex items-center gap-2 text-[13px] font-medium text-[#1d1d1f]">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1d1d1f] text-[11px] text-white">✓</span>
          Transfer successful
        </div>
      </Card>
    </div>
  );
}

function ArtStatement() {
  const rows = [
    ["Transfer from Ada O.", "7DWAI", "Instagram"],
    ["Transfer from Chidinma O.", "KHK82", "TikTok · Tolu"],
    ["Transfer from Bayo M.", "TSR8X", "Instagram"],
  ];
  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#86868b]">Your statement</div>
          <span className="rounded-full bg-[#f5f5f7] px-2 py-0.5 text-[11px] text-[#86868b]">CSV · Excel · PDF</span>
        </div>
        <div className="mt-3 space-y-2">
          {rows.map(([n, c, s]) => (
            <div key={c} className="flex items-center justify-between gap-2 rounded-xl bg-[#f5f5f7] px-3 py-2">
              <div className="min-w-0">
                <div className="truncate text-[12.5px] text-[#1d1d1f]">{n}</div>
                <div className="text-[11px] text-[#6e6e73]">→ {s}</div>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#86868b]">{c}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ArtDashboard() {
  const platforms = [
    ["Instagram", 720, "#86868b"],
    ["TikTok", 410, "#86868b"],
    ["Facebook", 110, "#86868b"],
  ] as const;
  const max = 720;
  return (
    <div className="grid gap-4 sm:grid-cols-[1.25fr_1fr]">
      <Card className="p-6">
        <div className="text-[11px] font-medium uppercase tracking-wider text-[#86868b]">Money by platform · December</div>
        <div className="mt-5 space-y-4">
          {platforms.map(([n, v, c]) => (
            <div key={n}>
              <div className="flex items-baseline justify-between text-[14px]">
                <span className="flex items-center gap-2 font-medium text-[#1d1d1f]"><Dot c={c} />{n}</span>
                <span className="font-semibold tabular-nums text-[#1d1d1f]">₦{v},000</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-[#f0f0f2]">
                <div className="h-2 rounded-full" style={{ width: `${(v / max) * 100}%`, background: "#1d1d1f" }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
      <div className="grid gap-4">
        {[
          ["Ada", "#e8e8ed", "48,200 views", "3 sales"],
          ["Tolu", "#e8e8ed", "9,400 views", "27 sales"],
        ].map(([n, c, v, s]) => (
          <Card key={n} className="p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full text-[13px] font-semibold text-[#1d1d1f]" style={{ background: c }}>{n[0]}</span>
              <div>
                <div className="text-[14px] font-semibold text-[#1d1d1f]">{n}</div>
                <div className="text-[12px] text-[#86868b]">Creator</div>
              </div>
            </div>
            <div className="mt-3 flex justify-between text-[13px]">
              <span className="text-[#86868b]">{v}</span>
              <span className="font-semibold text-[#1d1d1f]">{s}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Content
// ─────────────────────────────────────────────────────────────────────────────

const STEPS = [
  { n: "01", title: "Make a link.", body: "One Proova link for each ad, post or creator you pay. Use it anywhere you’d put a link.", art: <ArtLink /> },
  { n: "02", title: "Every tap gets a code.", body: "Each person who taps gets their own short code. When the link opens WhatsApp, the code is already in their first message.", art: <ArtCode /> },
  { n: "03", title: "They pay with the code.", body: "Buyers add the code to their transfer note. Card payments on your site through Paystack are traced automatically.", art: <ArtPay /> },
  { n: "04", title: "Upload your statement.", body: "Proova reads every payment and matches each code to the ad that brought it. No bank login, ever.", art: <ArtStatement /> },
];

const BUCKETS = [
  { c: "#10b981", t: "Traced", d: "Carried a code, or paid through Paystack. Tied to the exact ad." },
  { c: "#2F7BFF", t: "Assigned by you", d: "You know where it came from, so you say so. Never filled in for you." },
  { c: "#FFB000", t: "Not traced yet", d: "A real sale with no code. Kept visible, never guessed." },
  { c: "#a1a1a6", t: "Set aside", d: "Money going out. Kept out of your sales." },
];

const NEEDS = [
  ["A link to share", "In an ad, a post, a bio or a creator’s caption. No website needed."],
  ["Your bank details", "Saved once, sent with every payment request."],
  ["A statement export", "CSV, Excel or PDF from your banking app."],
  ["Paystack (optional)", "Card payments on your site are traced on their own."],
];

const FAQS = [
  { q: "Will my customers really add the code?", a: "On WhatsApp it’s already in their first message, and your payment request shows it with one clear reason to use it: so you can confirm their order fast. Proova shows how many sales carried a code each month, so you always know how complete the picture is." },
  { q: "Do I need a website?", a: "No. A Proova link can open a WhatsApp chat with you directly. If you do have a store, the link can go there instead." },
  { q: "How is this different from my ads dashboard?", a: "Ad dashboards count views and clicks. They can’t see a sale that closes in a DM or by bank transfer. Proova starts from the money in your account and works back to the ad." },
  { q: "Do you need my bank login?", a: "No. You upload a statement you exported yourself. Uploading the same period twice never double counts." },
  { q: "Where is Proova available?", a: "For sellers in Nigeria, the US, the UK and the eurozone, each account in its own currency: NGN, USD, GBP or EUR. Nothing is converted. Everywhere else, join the waitlist." },
];

// ─────────────────────────────────────────────────────────────────────────────

export default function TourPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f5f5f7] text-[#1d1d1f] antialiased" style={{ fontFamily: APPLE_FONT }}>
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#f5f5f7]/80 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-12 max-w-[1080px] items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/proova.png" alt="" width={24} height={24} className="h-6 w-6 object-contain" priority />
            <span className="text-[15px] font-semibold tracking-tight">Proova</span>
          </Link>
          <nav className="hidden items-center gap-7 text-[12.5px] text-[#1d1d1f]/80 md:flex">
            <a href="#how" className="hover:text-[#1d1d1f]">How it works</a>
            <a href="#dashboard" className="hover:text-[#1d1d1f]">Dashboard</a>
            <a href="#start" className="hover:text-[#1d1d1f]">Getting started</a>
            <a href="#faq" className="hover:text-[#1d1d1f]">FAQ</a>
            <Link href="/pricing" className="hover:text-[#1d1d1f]">Pricing</Link>
          </nav>
          <Link href="/waitlist" className="rounded-full bg-[#0071e3] px-3.5 py-1.5 text-[12.5px] font-medium text-white transition hover:bg-[#0077ed]">
            Join waitlist
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="px-5 pb-20 pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <div className="text-[17px] font-semibold sm:text-[21px]" style={{ color: "#6e6e73" }}>
            How Proova works
          </div>
          <Display as="h1" className="mt-3 text-[44px] leading-[1.04] sm:text-[72px]">
            See which ads actually make you <U>money.</U>
          </Display>
          <p className="mx-auto mt-6 max-w-[600px] text-[19px] leading-[1.45] text-[#6e6e73] sm:text-[21px]">
            Not likes. Not clicks. Real sales, traced back to the ad, post or creator that brought them.
          </p>
        </Reveal>
        <Reveal delay={150} className="mx-auto mt-12 max-w-[1080px] sm:mt-16">
          <ExplainerVideo />
        </Reveal>
      </section>

      {/* Statement */}
      <section className="bg-white px-5 py-24 sm:py-36">
        <Reveal className="mx-auto max-w-[900px] text-center">
          <Display className="text-[36px] leading-[1.08] sm:text-[60px]">
            Most sales happen in DMs and bank transfers.
            <span className="block text-[#86868b]">Your ad dashboard can’t see them.</span>
          </Display>
          <p className="mx-auto mt-8 max-w-[620px] text-[19px] leading-[1.5] text-[#6e6e73] sm:text-[21px]">
            Proova is for business owners who advertise to sell. It follows each sale from the tap, through the chat, to the money in your account.
          </p>
        </Reveal>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-12 px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-[1080px]">
          <Reveal className="text-center">
            <Display className="text-[40px] leading-[1.05] sm:text-[56px]">Four steps. <U>No guessing.</U></Display>
          </Reveal>
          <div className="mt-16 grid gap-5 sm:mt-20 md:grid-cols-2">
            {STEPS.map((s, k) => (
              <Reveal key={s.n} delay={(k % 2) * 120}>
                <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white px-7 pb-10 pt-9 sm:px-10">
                  <div className="text-[13px] font-semibold text-[#86868b]">{s.n}</div>
                  <Display as="h3" className="mt-2 text-[28px] leading-tight sm:text-[32px]">{s.title}</Display>
                  <p className="mt-3 max-w-[420px] text-[16px] leading-[1.5] text-[#6e6e73] sm:text-[17px]">{s.body}</p>
                  <div className="mt-10 flex flex-1 items-end rounded-[22px] bg-[#f5f5f7] px-5 py-10">{s.art}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sell both ways */}
      <section className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-[1080px]">
          <Reveal className="text-center">
            <Display className="text-[40px] leading-[1.05] sm:text-[56px]">Sell both ways? <U>Covered.</U></Display>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {[
              { t: "Website sales", d: "Put your Proova link on the ad. When the buyer pays by card through Paystack, the sale is matched to their click automatically.", tag: "Automatic" },
              { t: "DM sales", d: "The buyer’s code arrives with their message and leaves with their transfer. Upload your statement and Proova does the matching.", tag: "Code in the chat" },
            ].map((b, k) => (
              <Reveal key={b.t} delay={k * 120}>
                <div className="h-full rounded-[28px] bg-[#f5f5f7] p-9 sm:p-11">
                  <span className="inline-flex rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#1d1d1f] ring-1 ring-black/5">{b.tag}</span>
                  <Display as="h3" className="mt-5 text-[28px] sm:text-[32px]">{b.t}</Display>
                  <p className="mt-3 text-[17px] leading-[1.5] text-[#6e6e73]">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section id="dashboard" className="scroll-mt-12 px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-[1080px]">
          <Reveal className="mx-auto max-w-[760px] text-center">
            <Display className="text-[40px] leading-[1.05] sm:text-[56px]">Know who’s really <U>selling</U> for you.</Display>
            <p className="mx-auto mt-6 max-w-[600px] text-[19px] leading-[1.5] text-[#6e6e73]">
              The creator with the most views isn’t always the one bringing in money. Your dashboard shows money by platform, post and creator, so you spend where it works.
            </p>
          </Reveal>
          <Reveal delay={150} className="mx-auto mt-14 max-w-[860px]">
            <ArtDashboard />
            <p className="mt-4 text-center text-[12px] text-[#86868b]">Illustration with example numbers.</p>
          </Reveal>
        </div>
      </section>

      {/* Never guesses */}
      <section className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-[1080px]">
          <Reveal className="mx-auto max-w-[760px] text-center">
            <Display className="text-[40px] leading-[1.05] sm:text-[56px]">Proova never <U>guesses.</U></Display>
            <p className="mx-auto mt-6 max-w-[600px] text-[19px] leading-[1.5] text-[#6e6e73]">
              Every payment lands in exactly one place. A smaller number you can trust beats a bigger one you can’t.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUCKETS.map((b, k) => (
              <Reveal key={b.t} delay={k * 80}>
                <div className="h-full rounded-[22px] bg-[#f5f5f7] p-7">
                  <div className=" text-[19px] font-semibold tracking-tight">{b.t}</div>
                  <p className="mt-2 text-[15px] leading-[1.5] text-[#6e6e73]">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Getting started */}
      <section id="start" className="scroll-mt-12 px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-[1080px]">
          <Reveal className="text-center">
            <Display className="text-[40px] leading-[1.05] sm:text-[56px]">What you need to start.</Display>
            <p className="mx-auto mt-5 max-w-[560px] text-[19px] text-[#6e6e73]">No developer. No new hardware. Nothing for your buyers to install.</p>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-[900px] gap-x-12 gap-y-10 sm:grid-cols-2">
            {NEEDS.map(([t, d], k) => (
              <Reveal key={t} delay={(k % 2) * 100} className="flex gap-4">
                <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-semibold text-white" style={{ background: "#1d1d1f" }}>{k + 1}</span>
                <div>
                  <div className="text-[19px] font-semibold tracking-tight">{t}</div>
                  <p className="mt-1 text-[16px] leading-[1.5] text-[#6e6e73]">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-12 bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-[760px]">
          <Reveal className="text-center">
            <Display className="text-[40px] leading-[1.05] sm:text-[56px]">Questions.</Display>
          </Reveal>
          <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-semibold tracking-tight marker:hidden">
                  {f.q}
                  <span className="text-[24px] font-light text-[#86868b] transition duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 pr-10 text-[17px] leading-[1.55] text-[#6e6e73]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-white px-5 py-28 sm:py-40">
        <Reveal className="relative z-10 mx-auto max-w-[760px] text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white shadow-[0_10px_40px_rgba(0,0,0,0.12)]">
            <Image src="/proova.png" alt="Proova" width={36} height={36} className="h-9 w-9 object-contain" />
          </div>
          <Display className="mt-8 text-[44px] leading-[1.04] sm:text-[64px]">No more <U>guessing.</U></Display>
          <p className="mx-auto mt-5 max-w-[520px] text-[19px] text-[#6e6e73]">We’re onboarding sellers in small groups and helping each one trace their first sale.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link href="/waitlist" className="rounded-full bg-[#0071e3] px-7 py-3 text-[17px] font-medium text-white transition hover:bg-[#0077ed]">Join the waitlist</Link>
            <Link href="/pricing" className="text-[17px] text-[#0066cc] hover:underline">See pricing ›</Link>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 bg-[#f5f5f7] px-5 py-8 text-[12px] text-[#6e6e73]">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Proova. All rights reserved.</div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/" className="hover:text-[#1d1d1f]">Home</Link>
            <Link href="/pricing" className="hover:text-[#1d1d1f]">Pricing</Link>
            <Link href="/waitlist" className="hover:text-[#1d1d1f]">Waitlist</Link>
            <Link href="/trust#privacy-policy" className="hover:text-[#1d1d1f]">Privacy</Link>
            <Link href="/trust#terms" className="hover:text-[#1d1d1f]">Terms</Link>
            <a href="mailto:hello@proova.app" className="hover:text-[#1d1d1f]">hello@proova.app</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
