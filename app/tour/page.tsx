"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Ban,
  BarChart3,
  FileSpreadsheet,
  Globe2,
  Landmark,
  Link2,
  MessageCircle,
  Play,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";

/*
 * Tour page laid out like a product sheet: one white canvas on a light gray page,
 * title, video beside a compact facts card, then short sections under the video.
 */

const VIDEO_SRC = "/tour/proova-explainer.mp4";
const VIDEO_POSTER = "/tour/proova-explainer-poster.jpg";

const FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", var(--font-inter), Inter, Helvetica, Arial, sans-serif';

function ExplainerVideo() {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [started, setStarted] = React.useState(false);
  const play = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    void v.play();
  };
  return (
    <div className="relative overflow-hidden rounded-[18px] bg-[#f5f5f7]">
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
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/80 py-1.5 pl-1.5 pr-3.5 text-[12px] font-medium text-white backdrop-blur transition group-hover:bg-black sm:bottom-4 sm:left-4">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white">
              <Play className="h-3 w-3 fill-black text-black" />
            </span>
            Watch · 1:23
          </span>
        </button>
      ) : null}
    </div>
  );
}

const FACTS = [
  { icon: Link2, k: "Works with", v: "Ads, posts and creators" },
  { icon: Landmark, k: "Payments", v: "Bank transfer and Paystack" },
  { icon: FileSpreadsheet, k: "Statements", v: "CSV, Excel or PDF" },
];

const SPECS = [
  { k: "Currencies", v: "₦  $  £  €" },
  { k: "Live in", v: "NG, US, UK, EU" },
  { k: "Buyers install", v: "Nothing" },
  { k: "Bank login", v: "Never needed" },
];

const STEPS = [
  ["01", "Make a Proova link for each ad, post or creator you pay."],
  ["02", "Every tap gets its own short code. On WhatsApp it’s already in the buyer’s first message."],
  ["03", "The buyer pays with the code in the transfer note. Paystack card payments are traced automatically."],
  ["04", "Upload your bank statement. Proova matches each code to the ad that brought it."],
  ["05", "Your dashboard shows real money by platform, post and creator."],
];

const BUCKETS = [
  ["Traced", "Carried a code or paid through Paystack."],
  ["Assigned by you", "You know the source, so you set it yourself."],
  ["Not traced yet", "A real sale with no code. Never guessed."],
  ["Set aside", "Money going out. Kept out of sales."],
];

const WHY = [
  { icon: BarChart3, t: "Real money", d: "Sales from your account, not clicks or views." },
  { icon: MessageCircle, t: "Built for DMs", d: "Works when sales close in chat and by transfer." },
  { icon: ShieldCheck, t: "Never guesses", d: "Only counts what a code or Paystack can prove." },
];

const NEEDS = [
  { icon: Smartphone, t: "A place to share a link", d: "An ad, a post, a bio or a creator’s caption. No website needed." },
  { icon: Landmark, t: "Your bank details", d: "Saved once, included in every payment request." },
  { icon: FileSpreadsheet, t: "A statement export", d: "From your banking app, as often as you like." },
];

const FAQS = [
  ["Will my customers really add the code?", "On WhatsApp it’s already in their first message, and your payment request asks for it so you can confirm their order fast. Proova shows how many sales carried a code each month."],
  ["How is this different from my ads dashboard?", "Ad dashboards stop at the click. Proova starts from the money in your account and works back to the ad."],
  ["Do I need a website?", "No. A Proova link can open a WhatsApp chat with you directly, or go to your store if you have one."],
  ["What if a payment has no code?", "It shows as “not traced yet”. You can assign it yourself, but Proova never fills it in for you."],
];

function Section({ title, children, first }: { title: string; children: React.ReactNode; first?: boolean }) {
  return (
    <section className={first ? "pb-8" : "border-t border-black/[0.07] py-8"}>
      <h2 className="text-[17px] font-medium tracking-[-0.01em] text-[#111]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function TourPage() {
  return (
    <main className="min-h-screen bg-[#f3f3f3] text-[#111] antialiased sm:px-6 sm:py-8 lg:py-12" style={{ fontFamily: FONT }}>
      <div className="mx-auto max-w-[1080px] bg-white px-5 pb-10 sm:rounded-[22px] sm:px-8 sm:pb-12 lg:px-10">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4 py-5 text-[13.5px]">
          <Link href="/" className="flex items-center gap-2 font-medium">
            <Image src="/proova.png" alt="" width={20} height={20} className="h-5 w-5 object-contain" priority />
            Proova
          </Link>
          <div className="hidden text-[#6b6b6b] md:block">
            Live in: <span className="text-[#111]">Nigeria, US, UK, Eurozone</span>
          </div>
          <nav className="flex items-center gap-5">
            <a href="#how" className="hidden hover:text-[#6b6b6b] sm:inline">How it works</a>
            <a href="#faq" className="hidden hover:text-[#6b6b6b] sm:inline">FAQ</a>
            <Link href="/pricing" className="hover:text-[#6b6b6b]">Pricing</Link>
          </nav>
        </header>

        {/* Title */}
        <div className="pb-8 pt-10 sm:pb-10 sm:pt-16">
          <h1 className="text-[44px] font-medium leading-[0.98] tracking-[-0.045em] sm:text-[72px]">How Proova works</h1>
          <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-[#6b6b6b] sm:text-[16px]">
            See which ads, posts and creators actually make you money. Not clicks or views: real sales, traced to where they came from.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-x-8 lg:gap-y-10">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <ExplainerVideo />
          </div>

          {/* Right: facts card */}
          <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="rounded-[18px] bg-[#f7f7f7] p-6 lg:sticky lg:top-6">
              <ul className="space-y-3 text-[14px]">
                {FACTS.map(({ icon: Icon, k, v }) => (
                  <li key={k} className="flex items-start gap-2.5">
                    <Icon className="mt-[2px] h-4 w-4 shrink-0 text-[#6b6b6b]" strokeWidth={1.6} />
                    <span>
                      <span className="text-[#6b6b6b]">{k}: </span>
                      {v}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="my-5 h-px bg-black/[0.07]" />

              <dl className="grid grid-cols-2 gap-x-4 gap-y-4">
                {SPECS.map(({ k, v }) => (
                  <div key={k}>
                    <dt className="text-[12px] text-[#6b6b6b]">{k}</dt>
                    <dd className="mt-0.5 text-[14px]">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="my-5 h-px bg-black/[0.07]" />

              <div className="flex items-baseline gap-1.5">
                <span className="text-[26px] font-medium tracking-[-0.03em]">Founder access</span>
              </div>
              <p className="mt-1 text-[13px] text-[#6b6b6b]">Small groups, set up with us.</p>

              <div className="mt-5 flex items-center gap-2">
                <Link href="/waitlist" className="flex h-11 flex-1 items-center justify-center rounded-full bg-[#111] text-[14px] font-medium text-white transition hover:bg-black">
                  Join the waitlist
                </Link>
                <Link href="/pricing" aria-label="See pricing" className="grid h-11 w-11 place-items-center rounded-full bg-[#111] text-white transition hover:bg-black">
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-5 flex items-center gap-2 text-[12px] text-[#6b6b6b]">
                <Ban className="h-3.5 w-3.5" strokeWidth={1.6} /> No bank login
                <span className="mx-1">·</span>
                <Users className="h-3.5 w-3.5" strokeWidth={1.6} /> Nothing for buyers
              </div>
            </div>
          </aside>

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <div>
              <Section title="Overview" first>
                <div className="space-y-3 text-[14.5px] leading-[1.6] text-[#333]">
                  <p>Most sales from ads don’t happen on a website. They happen in DMs, on WhatsApp and by bank transfer, where your ad dashboard can’t see them.</p>
                  <p>Proova gives every tap on your link its own short code. The code travels with the buyer’s message and their payment, so when you upload your statement, each sale is matched to the ad that brought it.</p>
                </div>
              </Section>

              <div id="how" className="scroll-mt-6">
                <Section title="How it works">
                  <ol className="space-y-2.5 text-[14.5px] leading-[1.5] text-[#333]">
                    {STEPS.map(([n, t]) => (
                      <li key={n} className="flex gap-3">
                        <span className="w-6 shrink-0 tabular-nums text-[#9a9a9a]">{n}</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ol>
                </Section>
              </div>

              <Section title="Why sellers use it">
                <div className="grid gap-3 sm:grid-cols-3">
                  {WHY.map(({ icon: Icon, t, d }) => (
                    <div key={t} className="flex items-start gap-3 rounded-[14px] bg-[#f7f7f7] px-4 py-4 sm:block sm:px-4 sm:py-6 sm:text-center">
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#111] sm:mx-auto sm:mt-0" strokeWidth={1.6} />
                      <div>
                        <div className="text-[14.5px] font-medium sm:mt-3">{t}</div>
                        <p className="mt-1 text-[12.5px] leading-[1.5] text-[#6b6b6b] sm:mt-1.5">{d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="How every payment is counted">
                <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {BUCKETS.map(([t, d]) => (
                    <div key={t}>
                      <div className="text-[14px] font-medium">{t}</div>
                      <p className="mt-0.5 text-[13.5px] leading-[1.5] text-[#6b6b6b]">{d}</p>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="What you need">
                <ul className="space-y-4">
                  {NEEDS.map(({ icon: Icon, t, d }) => (
                    <li key={t} className="flex gap-3.5">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f3f3f3]">
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <div>
                        <div className="text-[14px] font-medium">{t}</div>
                        <p className="mt-0.5 text-[13.5px] leading-[1.5] text-[#6b6b6b]">{d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Section>

              <div id="faq" className="scroll-mt-6">
                <Section title="Questions">
                  <div className="divide-y divide-black/[0.07]">
                    {FAQS.map(([q, a]) => (
                      <details key={q} className="group py-3.5 first:pt-0">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14.5px] marker:hidden">
                          {q}
                          <span className="text-[18px] font-light text-[#9a9a9a] transition group-open:rotate-45">+</span>
                        </summary>
                        <p className="mt-2 pr-8 text-[13.5px] leading-[1.6] text-[#6b6b6b]">{a}</p>
                      </details>
                    ))}
                  </div>
                </Section>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="mt-12 flex flex-col gap-3 border-t border-black/[0.07] pt-6 text-[12px] text-[#6b6b6b] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5" strokeWidth={1.6} /> © {new Date().getFullYear()} Proova
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/" className="hover:text-[#111]">Home</Link>
            <Link href="/pricing" className="hover:text-[#111]">Pricing</Link>
            <Link href="/trust#privacy-policy" className="hover:text-[#111]">Privacy</Link>
            <Link href="/trust#terms" className="hover:text-[#111]">Terms</Link>
            <a href="mailto:hello@proova.app" className="hover:text-[#111]">hello@proova.app</a>
          </nav>
        </footer>
      </div>
    </main>
  );
}
