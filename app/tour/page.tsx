"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

// ─────────────────────────────────────────────────────────────────────────────
// Content
// Screens in /public/tour are real captures of the Proova app, taken against a
// seeded demo workspace ("Ada Beauty"), never pilot-merchant data.
// ─────────────────────────────────────────────────────────────────────────────

const WALKTHROUGH_ID = "T738Fx_dlYY";

const NAV = [
  { id: "how", label: "How it works" },
  { id: "honest", label: "How we count" },
  { id: "videos", label: "Videos" },
  { id: "status", label: "What’s live" },
  { id: "faq", label: "FAQ" },
] as const;

type Step = {
  n: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  img: { src: string; w: number; h: number; alt: string };
};

const STEPS: Step[] = [
  {
    n: "01",
    kicker: "Make a link",
    title: "One link for each post, platform or person.",
    body:
      "Pick the platform (TikTok, Instagram, WhatsApp and more), where people should land, and which post it’s for. Proova makes the link. Add the person who posts for you if you want to see what they bring in.",
    points: ["Works for your store, a product page or a WhatsApp chat", "No setup screens or jargon", "Creator is optional"],
    img: { src: "/tour/make-link.png", w: 2168, h: 1280, alt: "Proova app: making a tracking link by choosing a platform, destination and campaign" },
  },
  {
    n: "02",
    kicker: "Every tap is recorded",
    title: "Each click gets its own reference code.",
    body:
      "When someone taps your link, Proova records the click on our servers before forwarding them, so it isn’t lost on a slow connection. Every click gets a short code like KHK82. On WhatsApp, the code is already in the buyer’s first message.",
    points: ["Recorded before the redirect", "One unique code per click", "Search any code later"],
    img: { src: "/tour/events.png", w: 2168, h: 1280, alt: "Proova app: event feed listing clicks with their reference codes, campaign and platform" },
  },
  {
    n: "03",
    kicker: "Get paid",
    title: "Buyers pay with the reference.",
    body:
      "Send a ready-made payment request with your bank details and the buyer’s code, one tap to copy. For online checkouts, a small Paystack snippet carries the code for you, with nothing extra for the buyer to do.",
    points: ["Bank details saved once", "Reference shown big and copyable", "Paystack payments traced automatically"],
    img: { src: "/tour/get-paid.png", w: 2168, h: 858, alt: "Proova app: payment request message with bank details and the reference KHK82" },
  },
  {
    n: "04",
    kicker: "Upload your statement",
    title: "Drop in your bank statement. Proova does the matching.",
    body:
      "Export your statement as CSV, Excel or PDF and drop it in. Proova finds the transaction table, reads each payment, skips duplicates if you upload the same file twice, and matches every reference code back to its click.",
    points: ["CSV, Excel (.xlsx) or PDF", "Re-uploads never double count", "Re-check older rows any time"],
    img: { src: "/tour/import.png", w: 2168, h: 1200, alt: "Proova app: import screen to upload a bank statement as CSV, Excel or PDF" },
  },
  {
    n: "05",
    kicker: "See what sold",
    title: "Know which posts actually made you money.",
    body:
      "Your dashboard shows money traced to a platform, post or person, what couldn’t be placed yet, and refunds. It also shows how many buyers included their code, so you know how much of your revenue you can trust.",
    points: ["Amounts in your own currency, never converted", "Top platforms and creators by revenue", "Reference-code compliance rate"],
    img: { src: "/tour/overview.png", w: 2168, h: 1600, alt: "Proova app: revenue dashboard with net revenue, not traced yet, compliance rate and top platforms" },
  },
];

const BUCKETS = [
  {
    tone: "emerald",
    title: "Traced",
    body: "The payment carried a reference code (or came through Paystack), so it’s tied to the exact click. This is the number you can bet ad budget on.",
  },
  {
    tone: "sky",
    title: "Assigned by you",
    body: "You can tell Proova where a sale came from yourself. That’s your call, made on purpose. Proova never fills it in for you.",
  },
  {
    tone: "amber",
    title: "Not traced yet",
    body: "A real sale we couldn’t place. It stays visible as a to-do, never hidden and never guessed.",
  },
  {
    tone: "gray",
    title: "Set aside",
    body: "Money going out, and transfers that aren’t sales. Kept out of your revenue.",
  },
] as const;

const CLIPS = [
  { id: "Z50vL8LBXbU", title: "How tracing works", desc: "How a payment gets tied back to the click that started it." },
  { id: "4pZP6rMecrc", title: "Platforms, posts and creators", desc: "How links are organised so your reports stay readable." },
  { id: "pxWLXJku0GE", title: "Bank transfers and DMs", desc: "How Proova handles transfers, late payments and sales that close in chat." },
];

const LIVE = [
  "Tracking links for TikTok, Instagram, WhatsApp, Facebook, Snapchat and YouTube",
  "A unique reference code for every click",
  "Payment requests with your bank details and the code",
  "Bank statement import: CSV, Excel and PDF, with duplicate protection",
  "Paystack checkout tracing with a small snippet",
  "Refunds, edits and assigning a sale yourself",
  "Accounts in NGN, USD, GBP or EUR, shown natively",
];

const LATER = [
  "Automatically setting aside salary, rent and self-transfers",
  "Spotting refunds in your bank statement",
  "Connecting your bank directly instead of uploading",
  "Connecting your own Paystack account",
];

const FAQS = [
  {
    q: "Is this just Google Analytics?",
    a: "No. Analytics counts visits and on-site events, and can’t see a sale that closes in a DM or a bank transfer. Proova starts from the money: it ties each payment back to the click that caused it.",
  },
  {
    q: "Do my buyers have to do anything different?",
    a: "Only include the short reference in their transfer note, which the payment request makes easy to copy. On WhatsApp the code is already in their first message. Paystack checkouts need nothing from the buyer.",
  },
  {
    q: "What if a buyer forgets the code?",
    a: "The sale shows up as ‘not traced yet’, never guessed. You can assign it yourself, and it’s shown as your call. The compliance rate tells you how often codes are included.",
  },
  {
    q: "Which countries and currencies?",
    a: "Proova is live for sellers in Nigeria, the US, the UK and the eurozone. Each account works in its own currency (NGN, USD, GBP or EUR) and nothing is ever converted. Elsewhere, join the waitlist and we’ll reach out.",
  },
  {
    q: "Do you need my bank login?",
    a: "No. You upload a statement you exported yourself. Proova reads the transactions it needs and never asks for your bank login.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────

function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 shadow-sm", className)}>
      {children}
    </span>
  );
}

function SectionHead({ eyebrow, title, desc, center }: { eyebrow: string; title: React.ReactNode; desc?: string; center?: boolean }) {
  return (
    <div className={cx("max-w-2xl", center && "mx-auto text-center")}>
      <Pill>{eyebrow}</Pill>
      <h2 className="mt-4 text-[28px] font-semibold leading-[1.1] tracking-tight text-gray-900 sm:text-[36px]">{title}</h2>
      {desc ? <p className="mt-3 text-[15px] leading-relaxed text-gray-600 sm:text-base">{desc}</p> : null}
    </div>
  );
}

function AppFrame({ src, w, h, alt, priority }: { src: string; w: number; h: number; alt: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.10)]">
      <div className="flex items-center gap-1.5 border-b border-gray-100 bg-gray-50/80 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        <span className="ml-2 truncate text-[11px] font-medium text-gray-400">Proova · Ada Beauty (demo)</span>
      </div>
      <Image src={src} alt={alt} width={w} height={h} priority={priority} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
    </div>
  );
}

function YouTube({ id, title, className }: { id: string; title: string; className?: string }) {
  const [play, setPlay] = React.useState(false);
  return (
    <div className={cx("relative aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-gray-900", className)}>
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100" loading="lazy" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 shadow-lg transition group-hover:scale-105">
              <svg width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden><path d="M2 1.5v17L16.5 10 2 1.5z" fill="#111827" /></svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

const TONES: Record<string, { dot: string; card: string }> = {
  emerald: { dot: "bg-emerald-500", card: "border-emerald-200 bg-emerald-50/60" },
  sky: { dot: "bg-sky-500", card: "border-sky-200 bg-sky-50/60" },
  amber: { dot: "bg-amber-500", card: "border-amber-200 bg-amber-50/60" },
  gray: { dot: "bg-gray-400", card: "border-gray-200 bg-white/70" },
};

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-[3px] shrink-0" aria-hidden>
      <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

export default function TourPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#f5f5f7] text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-gray-200/70 bg-[#f5f5f7]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <Image src="/proova.png" alt="Proova" width={56} height={56} className="h-full w-full object-contain" priority />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">Proova</div>
              <div className="text-xs text-gray-500">Every sale, traced</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-gray-600 lg:flex">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="transition hover:text-gray-900">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/pricing" className="hidden rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50 sm:inline-flex">
              Pricing
            </Link>
            <Link href="/waitlist" className="inline-flex rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-black">
              Join waitlist
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_70%_0%,rgba(138,43,255,0.10),transparent_70%),radial-gradient(40%_50%_at_10%_10%,rgba(47,123,255,0.08),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:px-8 lg:pb-24">
          <div>
            <Pill>Product tour</Pill>
            <h1 className="mt-5 text-[36px] font-semibold leading-[1.05] tracking-tight sm:text-[48px] lg:text-[54px]">
              From a tap on your post to money in your account.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-gray-600 sm:text-[17px]">
              Half your sales close in a DM or a bank transfer, where normal analytics can’t see them.
              Here’s exactly how Proova ties each payment back to the post, platform or person that caused it.
            </p>

            {/* The proof line */}
            <div className="mt-7 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm shadow-sm">
              <span className="font-semibold">₦45,000</span>
              <span className="text-gray-400">→</span>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[13px] font-semibold text-emerald-700">ref KHK82</span>
              <span className="text-gray-400">→</span>
              <span className="font-semibold">TikTok / Tolu</span>
            </div>
            <p className="mt-2 text-xs text-gray-500">That one line is the whole product.</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#how" className="inline-flex rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-black">
                Take the tour
              </a>
              <Link href="/waitlist" className="text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900">
                Join the waitlist
              </Link>
            </div>
          </div>

          <div>
            <YouTube id={WALKTHROUGH_ID} title="Proova full walkthrough" className="shadow-[0_24px_60px_rgba(15,23,42,0.14)]" />
            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>Full walkthrough</span>
              <a href={`https://www.youtube.com/watch?v=${WALKTHROUGH_ID}`} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-gray-800">Watch on YouTube</a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works: the loop */}
      <section id="how" className="scroll-mt-20 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHead
            eyebrow="How it works"
            title="Five steps. You only set it up once."
            desc="These are real screens from the Proova app, using a demo shop called Ada Beauty."
          />

          {/* Step index */}
          <ol className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {STEPS.map((s) => (
              <li key={s.n}>
                <a href={`#step-${s.n}`} className="block rounded-2xl border border-gray-200 bg-[#f5f5f7] px-4 py-3 transition hover:border-gray-300 hover:bg-white">
                  <div className="text-[11px] font-semibold text-gray-400">{s.n}</div>
                  <div className="mt-0.5 text-sm font-semibold">{s.kicker}</div>
                </a>
              </li>
            ))}
          </ol>

          <div className="mt-16 space-y-20 sm:space-y-28">
            {STEPS.map((s, i) => (
              <div key={s.n} id={`step-${s.n}`} className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
                <div className={cx(i % 2 === 1 && "lg:order-2")}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gray-900 text-xs font-semibold text-white">{s.n}</span>
                    <span className="text-sm font-semibold text-gray-500">{s.kicker}</span>
                  </div>
                  <h3 className="mt-4 text-[24px] font-semibold leading-tight tracking-tight sm:text-[28px]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{s.body}</p>
                  <ul className="mt-5 space-y-2 text-sm text-gray-700">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2"><Check />{p}</li>
                    ))}
                  </ul>
                </div>
                <div className={cx(i % 2 === 1 && "lg:order-1")}>
                  <AppFrame {...s.img} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest by design */}
      <section id="honest" className="scroll-mt-20 border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <SectionHead
                eyebrow="How we count"
                title={<>Proova never guesses.</>}
                desc="Other tools give you their best estimate. Proova shows what it can prove. Every naira, dollar, pound or euro sits in exactly one of these four places, so a smaller number you can trust beats a bigger one you can’t."
              />
              <div className="mt-8">
                <AppFrame src="/tour/traced.png" w={2168} h={522} alt="Proova app: traced revenue table showing a payment, its reference and where it came from" />
              </div>
            </div>
            <div className="grid content-start gap-3 sm:grid-cols-2">
              {BUCKETS.map((b) => (
                <div key={b.title} className={cx("rounded-2xl border p-5", TONES[b.tone].card)}>
                  <div className="flex items-center gap-2">
                    <span className={cx("h-2.5 w-2.5 rounded-full", TONES[b.tone].dot)} />
                    <div className="text-sm font-semibold">{b.title}</div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{b.body}</p>
                </div>
              ))}
              <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:col-span-2">
                <div className="text-sm font-semibold">Refunds come off the right number</div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Mark a sale refunded and it’s taken out of net revenue, including the total for the platform or person it came from.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section id="videos" className="scroll-mt-20 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHead eyebrow="Videos" title="Short explainers" desc="A couple of minutes each, if you’d rather watch than read." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CLIPS.map((c) => (
              <div key={c.id}>
                <YouTube id={c.id} title={c.title} />
                <div className="mt-3 text-sm font-semibold">{c.title}</div>
                <p className="mt-1 text-sm text-gray-600">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Status */}
      <section id="status" className="scroll-mt-20 border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHead
            eyebrow="What’s live"
            title="What works today, and what’s next."
            desc="We’re running a guided pilot with a small group of sellers. What comes next depends on what we learn from them, not a fixed calendar."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live in the app
              </div>
              <ul className="mt-5 space-y-3 text-sm text-gray-700">
                {LIVE.map((x) => <li key={x} className="flex gap-2"><Check />{x}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-dashed border-gray-300 bg-white/50 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                <span className="h-2 w-2 rounded-full bg-gray-400" /> Later, based on the pilot
              </div>
              <ul className="mt-5 space-y-3 text-sm text-gray-600">
                {LATER.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gray-300" />{x}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-4 text-sm text-gray-600">
                <span className="font-semibold text-gray-900">Your data:</span> statements are read for transactions only, you can delete your
                workspace yourself, and we never sell data.{" "}
                <Link href="/trust" className="font-medium text-gray-900 underline underline-offset-4">Security &amp; privacy</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-gray-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionHead eyebrow="FAQ" title="Questions sellers ask" />
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold marker:hidden">
                  {f.q}
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gray-200 text-gray-500 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] bg-gray-900 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_80%_0%,rgba(138,43,255,0.35),transparent_70%),radial-gradient(40%_70%_at_10%_100%,rgba(255,120,0,0.25),transparent_70%)]" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-[28px] font-semibold leading-tight tracking-tight sm:text-[36px]">
                See which posts actually made you money.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[15px] text-white/70">
                We’re setting up sellers in small groups. Save your place and we’ll help you get your first sale traced.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/waitlist" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100">
                  Join the waitlist
                </Link>
                <Link href="/pricing" className="inline-flex rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  See pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
