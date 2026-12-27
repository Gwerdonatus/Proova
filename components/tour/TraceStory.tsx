"use client";

import * as React from "react";
import { Check, CheckCheck, ChevronLeft, Heart, Link2, MessageCircle, Send, Share2 } from "lucide-react";

/*
 * "One line, from the ad to the money": four phones, four steps, one line.
 *
 * Each phone is a still screen of one step. A single gradient line floats through all
 * four, passing exactly through the code KHK82 on each screen: the same sale, followed
 * from the tap to the bank statement. Everything shown matches the real product
 * (the link opens WhatsApp with "Hi, I'm interested, ref KHK82" already typed; the
 * payment request is the app's own wording). Demo shop data only.
 */

const MONO = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace';
const GRADIENT = "linear-gradient(90deg,#ff8a3d,#ff5f8f 35%,#b05cff 68%,#4d5bff)";

function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

const STEPS = [
  {
    t: "They tap your link",
    d: "Your ad, post or creator’s caption carries a Proova link. Each tap gets its own code.",
    who: "Customer’s phone",
  },
  {
    t: "You chat and send your account",
    d: "WhatsApp opens with “ref KHK82” already typed. You chat as usual, then send your account with the same code.",
    who: "Customer’s phone",
  },
  {
    t: "They pay with the code",
    d: "They copy KHK82 into the transfer note and send the money.",
    who: "Customer’s phone",
  },
  {
    t: "Your statement closes the loop",
    d: "Upload your statement. Proova matches KHK82 back to Tolu’s TikTok post.",
    who: "Your Proova",
  },
];

/** The code, highlighted. data-node marks where the line passes through. */
function Node({ children, className, pass = true }: { children: React.ReactNode; className?: string; pass?: boolean }) {
  return (
    <span data-node={pass ? "" : undefined} className={cx("relative inline-block rounded-[5px] bg-[#111] px-1.5 py-[1px] text-white shadow-[0_0_0_2px_#fff,0_0_0_4px_rgba(176,92,255,0.45)]", className)} style={{ fontFamily: MONO }}>
      {children}
    </span>
  );
}

function StatusBar({ dark }: { dark?: boolean }) {
  return (
    <div className={cx("relative z-10 flex h-9 items-center justify-between px-6 pt-1 text-[11px] font-semibold", dark ? "text-white" : "text-[#111]")}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className={cx("w-[3px] rounded-sm", dark ? "bg-white" : "bg-[#111]")} style={{ height: h }} />
          ))}
        </span>
        <span className={cx("ml-1 h-[10px] w-[20px] rounded-[3px] border p-[1px]", dark ? "border-white/70" : "border-[#111]/60")}>
          <span className={cx("block h-full w-[70%] rounded-[1px]", dark ? "bg-white" : "bg-[#111]")} />
        </span>
      </span>
    </div>
  );
}

// ── Screens (designed at 280 × 600) ──────────────────────────────────────────

function ScreenAd() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#141416] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_35%,#3b2a4a_0%,#1d1a24_55%,#121214_100%)]" />
      <div className="absolute left-1/2 top-[140px] -translate-x-1/2">
        <div className="relative mx-auto h-[150px] w-[74px]">
          <div className="absolute left-1/2 top-0 h-[34px] w-[30px] -translate-x-1/2 rounded-t-[8px] bg-gradient-to-b from-[#f2f2f2] to-[#bdbdc4]" />
          <div className="absolute bottom-0 h-[118px] w-full rounded-[18px] bg-gradient-to-br from-[#ffb38a] via-[#ff7aa8] to-[#b05cff] shadow-[0_30px_60px_-10px_rgba(176,92,255,0.6)]">
            <div className="absolute inset-x-3 top-7 h-px bg-white/50" />
            <div className="mt-10 text-center text-[9px] font-semibold uppercase tracking-[0.2em] text-white/90">Glow</div>
          </div>
        </div>
        <div className="mx-auto mt-3 h-3 w-24 rounded-[50%] bg-black/50 blur-md" />
      </div>
      <StatusBar dark />
      <div className="relative z-10 mt-1 flex justify-center gap-5 text-[12px] font-semibold">
        <span className="text-white/55">Following</span>
        <span className="border-b-2 border-white pb-1">For You</span>
      </div>
      <div className="absolute right-3 top-[300px] z-10 flex flex-col items-center gap-4 text-[10px]">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#ffd36e] to-[#ff7a59] text-[13px] font-bold text-[#141416] ring-2 ring-white">T</div>
        {[
          [Heart, "48.2K"],
          [MessageCircle, "1,204"],
          [Share2, "Share"],
        ].map(([I, n]) => {
          const Icon = I as typeof Heart;
          return (
            <div key={n as string} className="flex flex-col items-center gap-1">
              <Icon className="h-6 w-6 fill-white/90 text-white/90" strokeWidth={1.5} />
              <span>{n as string}</span>
            </div>
          );
        })}
      </div>
      <div className="absolute bottom-[34px] left-3.5 right-16 z-10">
        <div className="text-[13px] font-semibold">@tolu.glow</div>
        <div className="mt-1 text-[11.5px] leading-[1.35] text-white/90">My go-to glow serum from Ada Beauty. Get yours here</div>
        <div className="mt-1.5 inline-flex rounded-[4px] bg-white/15 px-1.5 py-0.5 text-[9.5px] text-white/75">Paid partnership</div>
        <div className="relative mt-2.5">
          <span data-node className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[#111] shadow-[0_0_0_2px_rgba(20,20,22,1),0_0_0_4px_rgba(176,92,255,0.6)]">
            <Link2 className="h-3.5 w-3.5" />
            proova.app/t/summer
          </span>
          {/* where the finger taps */}
          <span className="absolute left-[150px] top-[18px] h-6 w-6 rounded-full bg-white/70 shadow-[0_4px_18px_rgba(0,0,0,0.4)] ring-[5px] ring-white/25 backdrop-blur-sm" />
        </div>
      </div>
    </div>
  );
}

function ChatShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[#efeae2]">
      <div className="bg-[#f6f5f3]">
        <StatusBar />
        <div className="flex items-center gap-2 border-b border-black/[0.06] px-2 pb-2.5">
          <ChevronLeft className="h-5 w-5 text-[#007aff]" />
          <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#ff9a8b] to-[#b05cff] text-[11px] font-semibold text-white">AB</div>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold text-[#111]">Ada Beauty</div>
            <div className="text-[10px] text-[#8a8a8e]">Business account</div>
          </div>
        </div>
      </div>
      <div className="relative flex-1 space-y-2 overflow-hidden px-3 pt-3 [background-image:radial-gradient(rgba(0,0,0,0.035)_1px,transparent_1px)] [background-size:14px_14px]">
        <div className="mx-auto w-fit rounded-md bg-white/80 px-2 py-0.5 text-[9.5px] text-[#667781]">Today</div>
        {children}
      </div>
    </div>
  );
}

function Out({ children, time }: { children: React.ReactNode; time: string }) {
  return (
    <div data-avoid className="ml-auto w-fit max-w-[84%] rounded-lg rounded-tr-sm bg-[#d9fdd3] px-2.5 py-1.5 text-[11.5px] leading-[1.35] text-[#111] shadow-[0_1px_0.5px_rgba(0,0,0,0.1)]">
      {children}
      <span className="ml-2 inline-flex translate-y-[2px] items-center gap-0.5 text-[8.5px] text-[#667781]">
        {time} <CheckCheck className="h-3 w-3 text-[#53bdeb]" />
      </span>
    </div>
  );
}

function In({ children, time }: { children: React.ReactNode; time: string }) {
  return (
    <div data-avoid className="w-fit max-w-[86%] rounded-lg rounded-tl-sm bg-white px-2.5 py-1.5 text-[11.5px] leading-[1.35] text-[#111] shadow-[0_1px_0.5px_rgba(0,0,0,0.1)]">
      {children}
      <span className="ml-2 inline-block translate-y-[2px] text-[8.5px] text-[#667781]">{time}</span>
    </div>
  );
}

function ScreenChat() {
  return (
    <ChatShell>
      <Out time="9:41">
        Hi, I’m interested, ref <Node pass={false}>KHK82</Node>
      </Out>
      <Out time="9:41">In the Glow serum ✨</Out>
      <In time="9:42">Hi! It’s ₦45,000. How many do you want?</In>
      <Out time="9:42">Just one. Send your account</Out>
      <In time="9:43">
        <div>Please send ₦45,000 to:</div>
        <div className="mt-1 grid grid-cols-[auto_1fr] gap-x-2 text-[#3b3b3f]">
          <span className="text-[#8a8a8e]">Bank</span>
          <span>Zenith Bank</span>
          <span className="text-[#8a8a8e]">Name</span>
          <span>Ada Beauty Ltd</span>
          <span className="text-[#8a8a8e]">Account</span>
          <span>0123456789</span>
        </div>
        <div className="mt-1.5 font-semibold">Add this reference to your transfer note:</div>
        <div className="mt-1">
          <Node>KHK82</Node>
        </div>
      </In>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-[#f6f5f3] px-2.5 pb-6 pt-2">
        <div className="flex-1 rounded-full bg-white px-3.5 py-2 text-[12px] text-[#8a8a8e] ring-1 ring-black/[0.06]">Message</div>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-[#25d366]">
          <Send className="h-4 w-4 fill-white text-white" />
        </div>
      </div>
    </ChatShell>
  );
}

function ScreenPay() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#f7f7f9]">
      <StatusBar />
      <div className="flex flex-1 flex-col px-4 pt-2">
        <div className="text-[18px] font-semibold tracking-[-0.02em] text-[#111]">Transfer</div>
        <div className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-black/[0.05]">
          <div className="text-[10.5px] text-[#8a8a8e]">To</div>
          <div className="mt-0.5 text-[13px] font-medium text-[#111]">Ada Beauty Ltd</div>
          <div className="text-[11px] text-[#8a8a8e]">Zenith Bank · 0123456789</div>
        </div>
        <div className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-black/[0.05]">
          <div className="text-[10.5px] text-[#8a8a8e]">Amount</div>
          <div className="mt-0.5 text-[26px] font-semibold tracking-[-0.03em] text-[#111]">₦45,000</div>
        </div>
        <div className="mt-3 rounded-2xl bg-white p-4 ring-2 ring-[#b05cff]/60">
          <div className="text-[10.5px] text-[#8a8a8e]">Transfer note</div>
          <div className="mt-1 text-[14px]">
            <Node>KHK82</Node>
          </div>
        </div>
        <div className="mt-3 text-[10.5px] leading-[1.45] text-[#8a8a8e]">From Ada Beauty’s payment request: “add this reference to your transfer note.”</div>
        <div className="mb-7 mt-auto grid h-12 place-items-center rounded-2xl bg-[#111] text-[14px] font-semibold text-white">Send ₦45,000</div>
      </div>
    </div>
  );
}

function ScreenStatement() {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[#fafafa] text-[#111]">
      <StatusBar />
      <div className="flex items-center gap-2 px-4 pb-3">
        <div className="grid h-7 w-7 place-items-center rounded-lg bg-white ring-1 ring-black/[0.06]">
          <span className="h-3 w-3 rounded-sm" style={{ background: GRADIENT }} />
        </div>
        <div className="leading-tight">
          <div className="text-[12px] font-semibold">Ada Beauty</div>
          <div className="text-[9.5px] text-[#8a8a8e]">Proova</div>
        </div>
      </div>
      <div className="px-4">
        <div className="text-[17px] font-semibold tracking-[-0.02em]">Statement import</div>
        <div className="mt-0.5 text-[10.5px] text-[#8a8a8e]">zenith-december.csv</div>
      </div>
      <div className="mx-3 mt-3 overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06]">
        {[
          ["TRF FRM EMEKA N", "P2Z7R", "₦18,000", "Instagram"],
          ["POS PURCHASE FUEL", "Money out · set aside", "−₦12,500", ""],
        ].map(([n, c, a, s]) => (
          <div key={n} className="flex items-center justify-between border-b border-black/[0.05] px-3 py-2.5 text-[10.5px] text-[#8a8a8e]">
            <div>
              <div>{n}</div>
              <div style={{ fontFamily: MONO }}>{c}</div>
            </div>
            <div className="text-right">
              <div>{a}</div>
              <div>{s}</div>
            </div>
          </div>
        ))}
        <div data-avoid className="bg-[#f3fbf5] px-3 py-3">
          <div className="flex items-center justify-between text-[11.5px]">
            <div>
              <div className="font-medium">TRF FRM CHIDINMA O</div>
              <div className="mt-1 text-[#8a8a8e]">
                Note: <Node>KHK82</Node>
              </div>
            </div>
            <div className="text-[13px] font-semibold">₦45,000</div>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[10.5px] font-medium text-[#15803d]">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-[#16a34a]">
              <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
            </span>
            Traced to TikTok · Tolu
          </div>
        </div>
      </div>
      <div className="mx-3 mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-black/[0.06]">
        <div className="text-[11px] font-semibold">Top platforms</div>
        <div className="mt-2 flex items-center justify-between rounded-xl bg-[#fafafa] px-2.5 py-2 ring-1 ring-black/[0.05]">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-[#111] text-[10px] font-bold text-white">♪</span>
            <span className="text-[11.5px] font-medium">TikTok</span>
          </div>
          <div className="text-right">
            <div className="text-[12px] font-semibold">₦177,500</div>
            <div className="text-[9.5px] font-medium text-[#15803d]">+₦45,000</div>
          </div>
        </div>
        <div className="mt-1.5 flex items-center justify-between rounded-xl px-2.5 py-2 text-[11px] text-[#8a8a8e]">
          <span>Instagram</span>
          <span>₦52,000</span>
        </div>
      </div>
    </div>
  );
}

const SCREENS = [ScreenAd, ScreenChat, ScreenPay, ScreenStatement];

// ── Phone: a 280 × 600 screen, drawn at 80% ──────────────────────────────────

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-[496px] w-[240px] shrink-0">
      <div className="origin-top-left scale-[0.8]">
        <div className="w-[300px] rounded-[50px] bg-[#1c1c1e] p-[10px] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.45),0_0_0_1px_rgba(0,0,0,0.08),inset_0_0_0_1.5px_rgba(255,255,255,0.08)]">
          <div className="relative h-[600px] w-[280px] overflow-hidden rounded-[40px] bg-black">
            {children}
            <div className="absolute left-1/2 top-[9px] z-40 h-[24px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── The line through all four ────────────────────────────────────────────────

/** Smooth curve through points (Catmull-Rom to cubic Bézier). */
function curve(p: Array<[number, number]>) {
  if (p.length < 2) return "";
  let d = `M ${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function useLine(ref: React.RefObject<HTMLDivElement>) {
  const [line, setLine] = React.useState<{ d: string; w: number; h: number; pts: Array<[number, number]>; boxes: Array<[number, number, number, number]> } | null>(null);
  React.useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const measure = () => {
      const r = root.getBoundingClientRect();
      const nodes = [...root.querySelectorAll<HTMLElement>("[data-node]")];
      // Cards the line slips behind, so it never runs across their text.
      const avoid = [...root.querySelectorAll<HTMLElement>("[data-avoid]")];
      const pts = nodes.map((n) => {
        const b = n.getBoundingClientRect();
        return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top] as [number, number];
      });
      const PAD = 7;
      const boxes = [...nodes, ...avoid].map((n) => {
        const b = n.getBoundingClientRect();
        return [b.left - r.left - PAD, b.top - r.top - PAD, b.width + PAD * 2, b.height + PAD * 2] as [number, number, number, number];
      });
      if (pts.length < 2) return;
      // Enter from the left edge and leave at the right edge.
      const first: [number, number] = [-40, pts[0][1] + 60];
      const last: [number, number] = [r.width + 40, pts[pts.length - 1][1] - 60];
      const all = [first, ...pts, last];
      setLine({ d: curve(all), w: r.width, h: r.height, pts, boxes });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [ref]);
  return line;
}

// ── Section body ─────────────────────────────────────────────────────────────

export default function TraceStory() {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const line = useLine(rowRef);

  return (
    <>
    {/* Phones and tablets: a sideways row; each phone snaps to the centre with its neighbours peeking in */}
    <div className="-mx-5 snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-[calc(50vw-120px)] pb-4 [scrollbar-width:none] sm:-mx-8 lg:mx-0 lg:snap-none lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
      <div ref={rowRef} className="relative mx-auto flex w-max gap-6 lg:w-full lg:justify-between lg:gap-0">
        {STEPS.map((s, i) => {
          const Screen = SCREENS[i];
          return (
            <figure key={s.t} className="w-[240px] shrink-0 snap-center snap-always lg:w-[23%]">
              <div className="flex justify-center">
                <Phone>
                  <Screen />
                </Phone>
              </div>
              <figcaption className="mx-auto mt-8 max-w-[240px]">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#111] text-[11px] text-white" style={{ fontFamily: MONO }}>
                    {i + 1}
                  </span>
                  <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#8a8a8e]" style={{ fontFamily: MONO }}>
                    {s.who}
                  </span>
                </div>
                <div className="mt-3 text-[18px] font-medium leading-[1.25] tracking-[-0.02em] text-[#111]">{s.t}</div>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#6e6e73]">{s.d}</p>
              </figcaption>
            </figure>
          );
        })}

        {/* The line: floats over the phones and passes through KHK82 on each screen */}
        {line ? (
          <svg aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 overflow-visible" width={line.w} height={line.h}>
            <defs>
              <linearGradient id="trace-line" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#ff8a3d" stopOpacity="0" />
                <stop offset="0.08" stopColor="#ff8a3d" />
                <stop offset="0.38" stopColor="#ff5f8f" />
                <stop offset="0.68" stopColor="#b05cff" />
                <stop offset="0.92" stopColor="#4d5bff" />
                <stop offset="1" stopColor="#4d5bff" stopOpacity="0" />
              </linearGradient>
              <filter id="trace-glow" x="-10%" y="-50%" width="120%" height="200%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
              <mask id="trace-mask" maskUnits="userSpaceOnUse" x={-60} y={-60} width={line.w + 120} height={line.h + 120}>
                <rect x={-60} y={-60} width={line.w + 120} height={line.h + 120} fill="#fff" />
                {line.boxes.map(([x, y, w, h], i) => (
                  <rect key={i} x={x} y={y} width={w} height={h} rx={10} fill="#000" />
                ))}
              </mask>
            </defs>
            <g mask="url(#trace-mask)">
              <path d={line.d} fill="none" stroke="url(#trace-line)" strokeWidth="10" strokeLinecap="round" opacity="0.25" filter="url(#trace-glow)" />
              <path d={line.d} fill="none" stroke="url(#trace-line)" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </svg>
        ) : null}
      </div>
    </div>
    <p className="mt-6 text-center text-[11px] uppercase tracking-[0.14em] text-[#8a8a8e] lg:hidden" style={{ fontFamily: MONO }}>
      Swipe to follow the sale →
    </p>
    </>
  );
}
