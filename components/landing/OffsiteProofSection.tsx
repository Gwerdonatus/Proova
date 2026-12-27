"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check } from "lucide-react";

/*
 * Why it matters. Shown, not argued: the same bank statement before and after Proova,
 * three decisions clean numbers change, and who it is for. The "how" lives in the
 * section above, so it is not repeated here. Demo shop data only.
 */

const GRADIENT = "linear-gradient(90deg,#ff8a3d,#ff5f8f 35%,#b05cff 68%,#4d5bff)";
const GRADIENT_V = "linear-gradient(180deg,#ff8a3d,#ff5f8f 35%,#b05cff 68%,#4d5bff)";
const MONO = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace';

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
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={cx("transition-all duration-700 ease-out", on ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** The thread that runs down the section, joining one part to the next. */
function Thread({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center py-6 sm:py-8" aria-hidden>
      <span className="h-12 w-[2px] rounded-full opacity-70" style={{ background: GRADIENT_V }} />
      <span className="mt-2 rounded-full border border-black/8 bg-white px-3 py-1 text-[10.5px] uppercase tracking-[0.14em] text-app-muted" style={{ fontFamily: MONO }}>
        {label}
      </span>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] uppercase tracking-[0.16em] text-black/45" style={{ fontFamily: MONO }}>
      {children}
    </div>
  );
}

// ── 1. The same statement, before and after ──────────────────────────────────

type Row = { name: string; amount: string; out?: boolean; tag: string; tone: "known" | "refund" | "open" };

const ROWS: Row[] = [
  { name: "TRF FRM CHIDINMA O", amount: "₦45,000", tag: "TikTok · Tolu", tone: "known" },
  { name: "TRF FRM EMEKA N", amount: "₦18,000", tag: "Instagram", tone: "known" },
  { name: "REFUND TO KUNLE A", amount: "−₦12,000", out: true, tag: "Refund · off TikTok", tone: "refund" },
  { name: "TRF FRM BISI A", amount: "₦26,000", tag: "WhatsApp · Chioma", tone: "known" },
  { name: "TRF FRM ADE K", amount: "₦30,000", tag: "Not traced yet", tone: "open" },
];

function Statement({ after }: { after?: boolean }) {
  return (
    <div
      className={cx(
        "relative h-full overflow-hidden rounded-[28px] border bg-white p-5 sm:p-6",
        after ? "border-black/10 shadow-[0_30px_70px_-30px_rgba(77,91,255,0.35)]" : "border-black/8 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.2)]"
      )}
    >
      {after ? <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: GRADIENT }} /> : null}
      <div className="flex items-center justify-between">
        <Eyebrow>{after ? "With Proova" : "Your statement today"}</Eyebrow>
        <span className="text-[11px] text-black/40" style={{ fontFamily: MONO }}>
          December
        </span>
      </div>

      <div className="mt-4 divide-y divide-black/[0.06]">
        {ROWS.map((r) => (
          <div key={r.name} className="flex items-center justify-between gap-3 py-2.5">
            <div className="min-w-0">
              <div className="truncate text-[12.5px] text-app-ink" style={{ fontFamily: MONO }}>
                {r.name}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <span className={cx("text-[13px] font-semibold tabular-nums", r.out ? "text-[#b42318]" : "text-app-ink")}>{r.amount}</span>
              {after ? (
                <span
                  className={cx(
                    "w-[128px] truncate rounded-full px-2.5 py-1 text-center text-[11px] font-medium",
                    r.tone === "known" && "bg-[#ecfdf3] text-[#15803d]",
                    r.tone === "refund" && "bg-[#fff1f0] text-[#b42318]",
                    r.tone === "open" && "bg-black/[0.05] text-black/55"
                  )}
                >
                  {r.tag}
                </span>
              ) : (
                <span className="w-[128px] rounded-full border border-dashed border-black/15 px-2.5 py-1 text-center text-[11px] text-black/35">Which post?</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl bg-[#f6f6f6] px-4 py-3 text-[13px] leading-snug text-app-muted">
        {after ? (
          <>
            <span className="font-semibold text-app-ink">Every naira has a source,</span> or is honestly marked as not traced yet. Refunds come off the
            channel that sold.
          </>
        ) : (
          <>
            <span className="font-semibold text-app-ink">The money arrived.</span> The reason it came didn’t. The click was on TikTok, the sale closed in
            WhatsApp, the payment was a transfer.
          </>
        )}
      </div>
    </div>
  );
}

// ── 2. What clean numbers change ─────────────────────────────────────────────

function Bar({ label, value, pct, strong, sub }: { label: string; value: string; pct: number; strong?: boolean; sub?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-[12.5px]">
        <span className={strong ? "font-medium text-app-ink" : "text-app-muted"}>{label}</span>
        <span className={cx("tabular-nums", strong ? "font-semibold text-app-ink" : "text-app-muted")}>{value}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/[0.05]">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: strong ? GRADIENT : "rgba(0,0,0,0.18)" }} />
      </div>
      {sub ? <div className="mt-1 text-[11px] text-black/40">{sub}</div> : null}
    </div>
  );
}

function Tile({ k, title, line, children }: { k: string; title: string; line: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col rounded-[28px] border border-black/8 bg-white p-5 shadow-[0_10px_30px_-22px_rgba(15,23,42,0.25)] sm:p-6">
      <div className="rounded-[20px] bg-[#f7f7f7] p-4">{children}</div>
      <div className="mt-5 flex items-center gap-2.5">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-black text-[11px] text-white" style={{ fontFamily: MONO }}>
          {k}
        </span>
        <h3 className="text-[17px] font-semibold tracking-tight text-app-ink">{title}</h3>
      </div>
      <p className="mt-2 text-[14px] leading-[1.55] text-app-muted">{line}</p>
    </div>
  );
}

function Donut({ pct }: { pct: number }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 80 80" className="h-[84px] w-[84px] -rotate-90">
      <defs>
        <linearGradient id="why-donut" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="0.4" stopColor="#ff5f8f" />
          <stop offset="0.75" stopColor="#b05cff" />
          <stop offset="1" stopColor="#4d5bff" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="9" />
      <circle cx="40" cy="40" r={r} fill="none" stroke="url(#why-donut)" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(c * pct) / 100} ${c}`} />
    </svg>
  );
}

// ── Section ──────────────────────────────────────────────────────────────────

const FOR_YOU = ["You pay for ads or creators", "Buyers finish in WhatsApp or DMs", "Many pay by bank transfer", "You can’t say which post sold"];

export function OffsiteProofSection() {
  return (
    <section id="why" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* Heading */}
      <Reveal className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center rounded-full border border-black/8 bg-white/72 px-3 py-1 text-[11px] font-semibold text-app-muted backdrop-blur">
          Why it matters
        </div>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-app-ink md:text-[44px] md:leading-[1.08]">
          Clicks are easy to count.
          <br />
          Sales aren’t.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-app-muted md:text-base">
          When a sale moves from a post to WhatsApp to a transfer, the money arrives without its story.
        </p>
      </Reveal>

      {/* 1 — before / after */}
      <div className="mt-10 grid items-stretch gap-4 md:mt-14 md:grid-cols-[1fr_auto_1fr] md:gap-5">
        <Reveal className="h-full">
          <Statement />
        </Reveal>
        <div className="flex items-center justify-center" aria-hidden>
          <span className="grid h-11 w-11 place-items-center rounded-full text-white shadow-[0_10px_30px_-8px_rgba(176,92,255,0.6)]" style={{ background: GRADIENT }}>
            <ArrowRight className="hidden h-5 w-5 md:block" />
            <ArrowDown className="h-5 w-5 md:hidden" />
          </span>
        </div>
        <Reveal className="h-full" delay={120}>
          <Statement after />
        </Reveal>
      </div>

      <Thread label="So you can" />

      {/* 2 — what clean numbers change */}
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        <Reveal className="h-full w-[84%] shrink-0 snap-center md:w-auto">
          <Tile k="1" title="Pay creators for sales" line="The creator with the most views isn’t always the one who sells.">
            <div className="space-y-3.5">
              <Bar label="Chioma" value="₦52,000" pct={31} sub="120K views" />
              <Bar label="Tolu" value="₦165,000" pct={100} strong sub="38K views" />
            </div>
          </Tile>
        </Reveal>
        <Reveal className="h-full w-[84%] shrink-0 snap-center md:w-auto" delay={100}>
          <Tile k="2" title="Put budget where it sells" line="See which channel brings money, not just traffic, before you spend more.">
            <div className="space-y-3">
              <Bar label="TikTok" value="₦177,500" pct={100} strong />
              <Bar label="Instagram" value="₦52,000" pct={29} />
              <Bar label="WhatsApp" value="₦39,000" pct={22} />
            </div>
          </Tile>
        </Reveal>
        <Reveal className="h-full w-[84%] shrink-0 snap-center md:w-auto" delay={200}>
          <Tile k="3" title="Report numbers you can defend" line="Traced and not traced, kept apart. Refunds taken off. Nothing guessed.">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Donut pct={79} />
                <span className="absolute inset-0 grid place-items-center text-[15px] font-semibold text-app-ink">79%</span>
              </div>
              <div className="space-y-1.5 text-[12.5px]">
                <div className="text-app-muted">Net revenue</div>
                <div className="text-[20px] font-semibold tracking-tight text-app-ink">₦313,000</div>
                <div className="text-[11px] text-black/45">79% traced · refunds off</div>
              </div>
            </div>
          </Tile>
        </Reveal>
      </div>

      <p className="mt-3 text-center text-[11px] uppercase tracking-[0.14em] text-black/40 md:hidden" style={{ fontFamily: MONO }}>
        Swipe →
      </p>

      <Thread label="Is this you?" />

      {/* 3 — who it is for, and the next step */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-[#0b0b0c] p-6 text-white sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl" style={{ background: GRADIENT }} />
          <div className="relative grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-12">
            <div>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {FOR_YOU.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-[14px] text-white/90">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-black">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight md:text-[30px] md:leading-[1.15]">Then Proova is built for you. Join early.</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/60">We’re shaping it with the first sellers, on their real sales. You talk to the founder, not a help desk.</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/waitlist"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-black transition hover:bg-white/90"
                >
                  Join the waitlist <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-[12.5px] text-white/45">Free to join · Early access</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
