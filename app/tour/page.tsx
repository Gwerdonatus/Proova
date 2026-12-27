"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

/*
 * The tour follows ONE sale end to end:
 *   Tolu posts on TikTok → Chidinma taps → WhatsApp opens with "ref KHK82" →
 *   Ada Beauty sends a payment request → Chidinma transfers ₦45,000 with KHK82 →
 *   the statement is uploaded → the dashboard credits TikTok / Tolu.
 *
 * Screens in /public/tour are real captures of the Proova app at phone size,
 * taken against a seeded demo shop ("Ada Beauty") that contains this exact sale.
 * Keep the numbers below in sync with those captures.
 */

const SALE = {
  amount: "₦45,000",
  ref: "KHK82",
  buyer: "Chidinma",
  creator: "Tolu",
  handle: "@tolu.glam",
  platform: "TikTok",
  shop: "Ada Beauty",
  bank: "GTBank",
  accountName: "Ada Beauty Ltd",
  accountNumber: "0123456789",
  toluBefore: "₦120,000",
  toluAfter: "₦165,000",
};

const WALKTHROUGH_ID = "T738Fx_dlYY";

function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

// ─────────────────────────────────────────────────────────────────────────────
// Phone frame + the six demo screens
// ─────────────────────────────────────────────────────────────────────────────

function Phone({ children, label, tone = "buyer" }: { children: React.ReactNode; label?: string; tone?: "buyer" | "seller" }) {
  return (
    <div className="mx-auto w-[288px] sm:w-[300px]">
      {label ? (
        <div className="mb-3 flex justify-center">
          <span className={cx(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold",
            tone === "buyer" ? "border-sky-200 bg-sky-50 text-sky-800" : "border-violet-200 bg-violet-50 text-violet-800"
          )}>
            <span className={cx("h-1.5 w-1.5 rounded-full", tone === "buyer" ? "bg-sky-500" : "bg-violet-500")} />
            {label}
          </span>
        </div>
      ) : null}
      <div className="rounded-[44px] bg-gray-900 p-2.5 shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
        <div className="relative h-[560px] overflow-hidden rounded-[36px] bg-white sm:h-[584px]">
          <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-gray-900" />
          {children}
        </div>
      </div>
    </div>
  );
}

function TapHint({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute -right-1 -top-1 flex h-4 w-4">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
      <span className="relative inline-flex h-4 w-4 rounded-full bg-sky-500" />
      <span className="sr-only">{children}</span>
    </span>
  );
}

function ScreenPost({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative h-full bg-gradient-to-b from-[#2a1a3a] via-[#3b1d2f] to-[#1a1220] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_35%,rgba(255,170,120,0.35),transparent_70%)]" />
      <div className="relative flex h-full flex-col justify-end p-5 pb-8">
        <div className="mb-auto mt-10 grid place-items-center">
          <div className="grid h-40 w-40 place-items-center rounded-3xl border border-white/15 bg-white/10 text-6xl backdrop-blur">✨</div>
          <div className="mt-3 text-xs text-white/60">Video · Glow set unboxing</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-xs font-bold">T</div>
          <div className="text-sm font-semibold">{SALE.handle}</div>
          <span className="rounded-full border border-white/30 px-2 py-0.5 text-[10px]">{SALE.platform}</span>
        </div>
        <p className="mt-2 text-[13px] leading-snug text-white/90">
          My skin has never looked this good 😍 The {SALE.shop} glow set is back. Order link in bio 👇
        </p>
        <button type="button" onClick={onNext} className="relative mt-4 w-full rounded-xl bg-white py-3 text-sm font-semibold text-gray-900 transition active:scale-[0.98]">
          Order on WhatsApp
          <TapHint>Tap to continue</TapHint>
        </button>
        <div className="mt-2 text-center text-[10px] text-white/50">proova.app/t/tolu-glow</div>
      </div>
    </div>
  );
}

function ChatHeader() {
  return (
    <div className="flex items-center gap-2 border-b border-black/5 bg-[#f0f2f5] px-4 pb-3 pt-10">
      <span className="text-gray-500">‹</span>
      <div className="grid h-8 w-8 place-items-center rounded-full bg-rose-100 text-xs font-bold text-rose-700">AB</div>
      <div className="leading-tight">
        <div className="text-sm font-semibold text-gray-900">{SALE.shop}</div>
        <div className="text-[10px] text-gray-500">WhatsApp Business</div>
      </div>
    </div>
  );
}

function ScreenChatDraft({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#efeae2]">
      <ChatHeader />
      <div className="flex-1 p-4">
        <div className="mx-auto w-fit rounded-md bg-white/70 px-2 py-1 text-[10px] text-gray-500">Today</div>
      </div>
      <div className="border-t border-black/5 bg-[#f0f2f5] p-3">
        <div className="text-[10px] font-medium text-gray-500">Already typed for her:</div>
        <div className="mt-1 flex items-end gap-2">
          <div className="flex-1 rounded-2xl bg-white px-3 py-2 text-[13px] text-gray-900">
            Hi, I&rsquo;m interested, ref <span className="rounded bg-emerald-100 px-1 font-mono font-semibold text-emerald-800">{SALE.ref}</span>
          </div>
          <button type="button" onClick={onNext} aria-label="Send message" className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25a35a] text-white">
            ➤<TapHint>Tap to send</TapHint>
          </button>
        </div>
      </div>
    </div>
  );
}

function Bubble({ me, children, time }: { me?: boolean; children: React.ReactNode; time: string }) {
  return (
    <div className={cx("flex", me ? "justify-end" : "justify-start")}>
      <div className={cx("max-w-[85%] rounded-xl px-3 py-2 text-[12.5px] leading-snug text-gray-900 shadow-sm", me ? "bg-[#d9fdd3]" : "bg-white")}>
        {children}
        <div className="mt-1 text-right text-[9px] text-gray-500">{time}</div>
      </div>
    </div>
  );
}

function ScreenPaymentRequest({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#efeae2]">
      <ChatHeader />
      <div className="flex-1 space-y-2 overflow-hidden p-3">
        <Bubble me time="10:02">Hi, I&rsquo;m interested, ref <b className="font-mono">{SALE.ref}</b></Bubble>
        <Bubble time="10:05">
          Please send {SALE.amount} to:
          <br /><br />
          Bank: {SALE.bank}<br />
          Account Name: {SALE.accountName}<br />
          Account Number: {SALE.accountNumber}
          <br /><br />
          IMPORTANT: add this reference to your transfer note:
          <br />
          <span className="mt-1 inline-block rounded bg-gray-900 px-2 py-0.5 font-mono text-[13px] font-bold tracking-wider text-white">{SALE.ref}</span>
          <br /><br />
          We use it to confirm your order immediately.
        </Bubble>
      </div>
      <div className="p-3">
        <button type="button" onClick={onNext} className="relative w-full rounded-full bg-[#25a35a] py-2.5 text-sm font-semibold text-white">
          Open bank app to pay<TapHint>Tap to continue</TapHint>
        </button>
      </div>
    </div>
  );
}

function ScreenBankTransfer({ onNext }: { onNext: () => void }) {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="flex h-full flex-col bg-[#f6f7fb]">
      <div className="bg-[#1b2a4a] px-5 pb-5 pt-10 text-white">
        <div className="text-xs text-white/60">Chidinma&rsquo;s bank app</div>
        <div className="mt-1 text-lg font-semibold">Transfer</div>
      </div>
      {!sent ? (
        <div className="flex-1 space-y-3 p-4 text-[13px]">
          {[
            ["To", `${SALE.accountName}`],
            ["Bank", `${SALE.bank} · ${SALE.accountNumber}`],
            ["Amount", SALE.amount],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-gray-200 bg-white px-3 py-2">
              <div className="text-[10px] text-gray-500">{k}</div>
              <div className="font-semibold text-gray-900">{v}</div>
            </div>
          ))}
          <div className="rounded-xl border-2 border-emerald-400 bg-white px-3 py-2">
            <div className="text-[10px] font-semibold text-emerald-700">Narration / note</div>
            <div className="font-mono font-semibold text-gray-900">{SALE.ref}</div>
          </div>
          <div className="text-[11px] text-gray-500">Pasted from the payment request. That&rsquo;s the only extra thing she does.</div>
          <button type="button" onClick={() => setSent(true)} className="relative mt-1 w-full rounded-xl bg-[#1b2a4a] py-3 text-sm font-semibold text-white">
            Send {SALE.amount}<TapHint>Tap to pay</TapHint>
          </button>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-3xl text-emerald-700">✓</div>
          <div className="mt-4 text-lg font-semibold text-gray-900">Transfer successful</div>
          <div className="mt-1 text-sm text-gray-600">{SALE.amount} to {SALE.accountName}</div>
          <div className="mt-1 font-mono text-xs text-gray-500">Note: {SALE.ref}</div>
          <button type="button" onClick={onNext} className="relative mt-8 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white">
            Switch to {SALE.shop}&rsquo;s side<TapHint>Continue</TapHint>
          </button>
        </div>
      )}
    </div>
  );
}

const STATEMENT_ROWS = [
  { d: "22 Dec", n: `TRF FROM CHIDINMA OKAFOR ref ${SALE.ref}`, a: "45,000", hit: true },
  { d: "21 Dec", n: "POS PURCHASE DISPATCH RIDER", a: "-4,500", out: true },
  { d: "19 Dec", n: "TRF FROM SADE OLA payment", a: "8,500", miss: true },
  { d: "18 Dec", n: "TRF FROM TEMI ADE ref 79CHZ", a: "26,000" },
  { d: "16 Dec", n: "TRF FROM AMAKA OBI ref 10U3B", a: "9,500" },
];

function ScreenStatement({ onNext }: { onNext: () => void }) {
  const [matched, setMatched] = React.useState(false);
  React.useEffect(() => {
    const t = window.setTimeout(() => setMatched(true), 900);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="flex h-full flex-col bg-[#f5f5f7]">
      <div className="border-b border-gray-200 bg-white px-4 pb-3 pt-10">
        <div className="text-[11px] text-gray-500">Proova · {SALE.shop}</div>
        <div className="text-base font-semibold text-gray-900">Import &amp; match</div>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-[11px] text-gray-700">
          📄 december-statement.xlsx
          <span className={cx("ml-auto font-semibold", matched ? "text-emerald-700" : "text-gray-500")}>{matched ? "Matched" : "Reading…"}</span>
        </div>
      </div>
      <div className="flex-1 space-y-1.5 overflow-hidden p-3">
        {STATEMENT_ROWS.map((r) => (
          <div key={r.n} className={cx(
            "rounded-xl border bg-white px-3 py-2 transition-all duration-500",
            matched && r.hit ? "border-emerald-400 ring-4 ring-emerald-100" : "border-gray-200",
            matched && r.out && "opacity-40"
          )}>
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-gray-500">{r.d}</span>
              <span className="font-semibold text-gray-900">₦{r.a}</span>
            </div>
            <div className="truncate text-[11px] text-gray-700">{r.n}</div>
            {matched ? (
              r.hit ? (
                <div className="mt-1 text-[11px] font-semibold text-emerald-700">{SALE.amount} → ref {SALE.ref} → {SALE.platform} / {SALE.creator}</div>
              ) : r.out ? (
                <div className="mt-1 text-[10px] text-gray-500">Money out · set aside</div>
              ) : r.miss ? (
                <div className="mt-1 text-[10px] font-semibold text-amber-700">No code · not traced yet</div>
              ) : (
                <div className="mt-1 text-[10px] font-semibold text-emerald-700">Traced</div>
              )
            ) : null}
          </div>
        ))}
      </div>
      <div className="p-3">
        <button type="button" onClick={onNext} disabled={!matched} className="relative w-full rounded-full bg-gray-900 py-2.5 text-sm font-semibold text-white disabled:opacity-40">
          Open dashboard{matched ? <TapHint>Continue</TapHint> : null}
        </button>
      </div>
    </div>
  );
}

function ScreenDashboard() {
  return (
    <div className="h-full overflow-y-auto bg-white pt-6">
      <Image src="/tour/m-dash-platforms.png" alt={`Proova app on a phone: compliance 79%, top platforms with TikTok first, and Tolu at ${SALE.toluAfter}`} width={780} height={1560} className="h-auto w-full" />
    </div>
  );
}

type DemoStep = {
  who: "buyer" | "seller";
  phoneLabel: string;
  title: string;
  body: string;
  behind: string;
};

const DEMO: DemoStep[] = [
  {
    who: "buyer",
    phoneLabel: "Chidinma’s phone",
    title: "Tolu posts about your glow set",
    body: "Tolu, who posts for you, shares a video on TikTok. The order button is the Proova link you made for her post.",
    behind: "You made this link once in Proova: platform TikTok, post “Glow set drop”, creator Tolu.",
  },
  {
    who: "buyer",
    phoneLabel: "Chidinma’s phone",
    title: "Chidinma taps, WhatsApp opens",
    body: "WhatsApp opens with her message already typed, including a short code: KHK82. She just hits send.",
    behind: "Before WhatsApp opened, Proova recorded the tap and gave it its own code. KHK82 now means “this person, from Tolu’s TikTok post”.",
  },
  {
    who: "buyer",
    phoneLabel: "Chidinma’s phone",
    title: "You reply with a payment request",
    body: "You send your bank details with her code, made for you by Proova in two taps. You paste it into the chat like any message.",
    behind: "In Proova’s Get paid screen you type ₦45,000 and KHK82, then tap Copy message. Your bank details are saved once.",
  },
  {
    who: "buyer",
    phoneLabel: "Chidinma’s phone",
    title: "She pays by transfer, with the code",
    body: "Chidinma transfers ₦45,000 from her bank app and pastes KHK82 into the note. That’s the only new thing she does.",
    behind: "No app to install and no account for the buyer. The code travels with the money into your bank statement.",
  },
  {
    who: "seller",
    phoneLabel: "Your phone",
    title: "You upload your statement",
    body: "At the end of the week or month, export your statement and drop it into Proova. It reads every payment and finds the codes.",
    behind: "CSV, Excel or PDF. Money going out is set aside. A payment with no code is kept as “not traced yet”, never guessed. Uploading the same file twice never double counts.",
  },
  {
    who: "seller",
    phoneLabel: "Your phone",
    title: "Now you know what Tolu is worth",
    body: `Chidinma’s ₦45,000 is credited to TikTok and Tolu. Tolu’s total for December goes from ${SALE.toluBefore} to ${SALE.toluAfter}.`,
    behind: "Book her again with confidence, or stop paying for posts that don’t sell. 79% of sales this month carried a code, so you know how much of the picture you can trust.",
  },
];

function InteractiveDemo() {
  const [i, setI] = React.useState(0);
  const step = DEMO[i];
  const next = () => setI((v) => Math.min(v + 1, DEMO.length - 1));
  const back = () => setI((v) => Math.max(v - 1, 0));

  const screens = [
    <ScreenPost key="0" onNext={next} />,
    <ScreenChatDraft key="1" onNext={next} />,
    <ScreenPaymentRequest key="2" onNext={next} />,
    <ScreenBankTransfer key="3" onNext={next} />,
    <ScreenStatement key="4" onNext={next} />,
    <ScreenDashboard key="5" />,
  ];

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
      {/* Narration */}
      <div className="order-2 lg:order-1">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Demo steps">
          {DEMO.map((d, k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={`Step ${k + 1}: ${d.title}`}
              onClick={() => setI(k)}
              className={cx(
                "h-2 rounded-full transition-all",
                k === i ? "w-8 bg-gray-900" : k < i ? "w-4 bg-gray-400" : "w-4 bg-gray-200 hover:bg-gray-300"
              )}
            />
          ))}
        </div>
        <div className="mt-5 hidden text-sm font-semibold text-gray-500 lg:block">
          Step {i + 1} of {DEMO.length} · {step.who === "buyer" ? "What your buyer sees" : "What you see"}
        </div>
        <h3 className="mt-2 hidden text-[26px] font-semibold leading-tight tracking-tight text-gray-900 sm:text-[30px] lg:block">{step.title}</h3>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-gray-700 sm:text-base">{step.body}</p>
        <div className="mt-5 max-w-lg rounded-2xl border border-gray-200 bg-white px-4 py-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Behind the scenes</div>
          <p className="mt-1 text-sm leading-relaxed text-gray-600">{step.behind}</p>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button type="button" onClick={back} disabled={i === 0} className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-50 disabled:opacity-40">
            Back
          </button>
          {i < DEMO.length - 1 ? (
            <button type="button" onClick={next} className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black">
              Next step
            </button>
          ) : (
            <button type="button" onClick={() => setI(0)} className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black">
              Watch it again
            </button>
          )}
          {i < DEMO.length - 1 ? <span className="hidden text-xs text-gray-500 sm:inline">or tap the blue dot on the phone</span> : null}
        </div>
      </div>

      {/* Phone */}
      <div className="order-1 lg:order-2">
        <div className="mb-4 text-center lg:hidden">
          <div className="text-xs font-semibold text-gray-500">Step {i + 1} of {DEMO.length}</div>
          <div className="mt-0.5 text-lg font-semibold leading-tight text-gray-900">{step.title}</div>
        </div>
        <Phone label={step.phoneLabel} tone={step.who}>
          <div key={i} className="h-full animate-[tourFade_.35s_ease-out]">{screens[i]}</div>
        </Phone>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Static sections
// ─────────────────────────────────────────────────────────────────────────────

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 shadow-sm">{children}</span>;
}

function SectionHead({ eyebrow, title, desc, center }: { eyebrow: string; title: React.ReactNode; desc?: React.ReactNode; center?: boolean }) {
  return (
    <div className={cx("max-w-2xl", center && "mx-auto text-center")}>
      <Pill>{eyebrow}</Pill>
      <h2 className="mt-4 text-[28px] font-semibold leading-[1.1] tracking-tight text-gray-900 sm:text-[36px]">{title}</h2>
      {desc ? <p className="mt-3 text-[15px] leading-relaxed text-gray-600 sm:text-base">{desc}</p> : null}
    </div>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={cx("mt-[3px] shrink-0", className)} aria-hidden>
      <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const APP_SCREENS = [
  { src: "/tour/m-links.png", title: "Make a link", desc: "Pick the platform, where people land, and the post. Add the creator if there is one." },
  { src: "/tour/m-events.png", title: "See every tap", desc: "Search a code like KHK82 to see exactly which post and creator it came from." },
  { src: "/tour/m-get-paid-msg.png", title: "Send a payment request", desc: "Amount + code in, a ready message out. Copy it into WhatsApp." },
  { src: "/tour/m-import.png", title: "Upload your statement", desc: "Drop in a CSV, Excel or PDF. Proova does the matching." },
  { src: "/tour/m-traced.png", title: "Check what was traced", desc: "Every payment with its code. Chidinma’s ₦45,000 is at the top." },
  { src: "/tour/m-dash-top.png", title: "Read your month", desc: "Money traced, money not traced yet, refunds, and how often buyers used the code." },
];

const BUCKETS = [
  { dot: "bg-emerald-500", card: "border-emerald-200 bg-emerald-50/60", title: "Traced", body: "The payment had a code (or came through Paystack), so it’s tied to the exact tap. The number you can plan ad spend on." },
  { dot: "bg-sky-500", card: "border-sky-200 bg-sky-50/60", title: "Assigned by you", body: "You can tell Proova where a sale came from yourself. Your call, made on purpose. Proova never fills it in for you." },
  { dot: "bg-amber-500", card: "border-amber-200 bg-amber-50/60", title: "Not traced yet", body: "A real sale with no code. It stays visible as a to-do, never hidden and never guessed." },
  { dot: "bg-gray-400", card: "border-gray-200 bg-white", title: "Set aside", body: "Money going out, like paying suppliers or a dispatch rider. Kept out of your sales." },
];

const NEEDS = [
  { icon: "🔗", title: "Somewhere to share a link", body: "Your bio, a post, a WhatsApp status, or a creator’s post. Links can open WhatsApp or your online store, so you don’t need a website." },
  { icon: "🏦", title: "Your bank account details", body: "Saved once, so every payment request includes them along with the buyer’s code." },
  { icon: "📄", title: "A statement you can export", body: "From your banking app, as CSV, Excel or PDF. Upload as often as you like. Not sure yours will work? Email us a sample." },
  { icon: "💳", title: "Paystack (optional)", body: "If you take card payments on your own site, a small snippet traces those automatically. No code needed from the buyer." },
];

const FAQS = [
  {
    q: "Will my customers really add the code?",
    a: "On WhatsApp the code is already in their first message, and the payment request shows it in bold with one reason to use it: so you can confirm their order quickly. Proova also shows the share of sales that carried a code each month, so you see exactly how well it’s working. Sales without a code stay ‘not traced yet’, and you can assign them yourself.",
  },
  {
    q: "Do I need a website?",
    a: "No. A Proova link can open a WhatsApp chat with you directly. If you do have a store, the link can go there instead.",
  },
  {
    q: "Is this just Google Analytics?",
    a: "No. Analytics counts visits, and can’t see a sale that closes in a DM or a bank transfer. Proova starts from the money in your statement and ties each payment back to the tap that caused it.",
  },
  {
    q: "Do you need my bank login?",
    a: "No. You upload a statement you exported yourself. Proova reads the transactions and never asks for your bank login.",
  },
  {
    q: "How often do I upload a statement?",
    a: "As often as you like: weekly, monthly, or after a big campaign. Uploading the same period twice never double counts.",
  },
  {
    q: "Which countries and currencies?",
    a: "Proova is live for sellers in Nigeria, the US, the UK and the eurozone. Each account works in its own currency (NGN, USD, GBP or EUR) and nothing is converted. Elsewhere, join the waitlist and we’ll reach out.",
  },
];

const CLIPS = [
  { id: "Z50vL8LBXbU", title: "How tracing works" },
  { id: "4pZP6rMecrc", title: "Platforms, posts and creators" },
  { id: "pxWLXJku0GE", title: "Bank transfers and DMs" },
];

function YouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = React.useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-gray-900">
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
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/95 shadow-lg transition group-hover:scale-105">
              <svg width="16" height="18" viewBox="0 0 18 20" fill="none" aria-hidden><path d="M2 1.5v17L16.5 10 2 1.5z" fill="#111827" /></svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

export default function TourPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#f5f5f7] text-gray-900">
      <style>{`@keyframes tourFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>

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
            <a href="#demo" className="hover:text-gray-900">Try it</a>
            <a href="#app" className="hover:text-gray-900">The app</a>
            <a href="#start" className="hover:text-gray-900">Getting started</a>
            <a href="#faq" className="hover:text-gray-900">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/pricing" className="hidden rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold shadow-sm transition hover:bg-gray-50 sm:inline-flex">Pricing</Link>
            <Link href="/waitlist" className="inline-flex rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-black">Join waitlist</Link>
          </div>
        </div>
      </header>

      {/* Intro */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(55%_60%_at_75%_0%,rgba(138,43,255,0.10),transparent_70%),radial-gradient(40%_50%_at_10%_10%,rgba(47,123,255,0.08),transparent_70%)]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
          <div className="max-w-3xl">
            <Pill>Product tour · 1 minute</Pill>
            <h1 className="mt-5 text-[36px] font-semibold leading-[1.05] tracking-tight sm:text-[50px]">
              Follow one sale from a TikTok post to your bank account.
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-gray-600 sm:text-[17px]">
              Your creator posts. A buyer DMs you and pays by transfer. Normally you&rsquo;d never know which post
              made that money. Tap through the six steps below to see how Proova knows, from both sides of the sale.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive demo */}
      <section id="demo" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 lg:px-8">
          <div className="rounded-[32px] border border-gray-200 bg-white/60 p-5 shadow-sm backdrop-blur sm:p-10">
            <InteractiveDemo />
          </div>
          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3"><b>Your buyer:</b> taps, sends a message that&rsquo;s already typed, pastes a code into her transfer.</div>
            <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3"><b>You:</b> make a link once, send payment requests, upload your statement.</div>
            <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3"><b>Proova:</b> records the tap, matches the code, and shows you which post made the money.</div>
          </div>
        </div>
      </section>

      {/* The real app */}
      <section id="app" className="scroll-mt-20 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHead
            eyebrow="The real app"
            title="This is what it looks like on your phone."
            desc="Real screens from Proova, using the same demo shop and the same sale. Swipe through on mobile."
          />
          <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0">
            {APP_SCREENS.map((s, k) => (
              <figure key={s.src} className="w-[260px] shrink-0 snap-center lg:w-auto">
                <div className="overflow-hidden rounded-[28px] border-[6px] border-gray-900 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.15)]">
                  <Image src={s.src} alt={`Proova app: ${s.title}`} width={780} height={1560} sizes="(min-width:1024px) 340px, 260px" className="h-auto w-full" />
                </div>
                <figcaption className="mt-4">
                  <div className="text-[11px] font-semibold text-gray-400">0{k + 1}</div>
                  <div className="text-sm font-semibold">{s.title}</div>
                  <p className="mt-1 text-sm text-gray-600">{s.desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* How we count */}
      <section className="border-t border-gray-200">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
          <SectionHead
            eyebrow="How we count"
            title="Proova never guesses."
            desc="Other tools give you their best estimate. Proova only counts what it can prove. Every payment sits in exactly one of these four places, because a smaller number you can trust beats a bigger one you can’t."
          />
          <div className="grid content-start gap-3 sm:grid-cols-2">
            {BUCKETS.map((b) => (
              <div key={b.title} className={cx("rounded-2xl border p-5", b.card)}>
                <div className="flex items-center gap-2">
                  <span className={cx("h-2.5 w-2.5 rounded-full", b.dot)} />
                  <div className="text-sm font-semibold">{b.title}</div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Getting started */}
      <section id="start" className="scroll-mt-20 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHead eyebrow="Getting started" title="What you need to start." desc="No developer, no new hardware, nothing for your buyers to install." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NEEDS.map((n) => (
              <div key={n.title} className="rounded-2xl border border-gray-200 bg-[#f5f5f7] p-5">
                <div className="text-2xl" aria-hidden>{n.icon}</div>
                <div className="mt-3 text-sm font-semibold">{n.title}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{n.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Live today:</span> links for TikTok, Instagram, WhatsApp, Facebook, Snapchat and YouTube ·
            a code for every tap · payment requests · statement import (CSV, Excel, PDF) · Paystack tracing · refunds and edits ·
            accounts in NGN, USD, GBP or EUR.{" "}
            <span className="text-gray-500">
              Later, depending on what we learn from the pilot: connecting your bank directly, and automatically setting aside salary and rent.
            </span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-gray-200">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionHead eyebrow="FAQ" title="What sellers ask us first" />
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {FAQS.map((f, k) => (
              <details key={f.q} className="group py-4" open={k === 0}>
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

      {/* Videos */}
      <section className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <SectionHead eyebrow="Videos" title="Prefer to watch?" />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <YouTube id={WALKTHROUGH_ID} title="Proova full walkthrough" />
              <div className="mt-3 text-sm font-semibold">Full walkthrough</div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {CLIPS.map((c) => (
                <div key={c.id} className="grid grid-cols-[140px_1fr] items-center gap-3 sm:block lg:grid">
                  <YouTube id={c.id} title={c.title} />
                  <div className="text-sm font-semibold sm:mt-2 lg:mt-0">{c.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] bg-gray-900 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_80%_0%,rgba(138,43,255,0.35),transparent_70%),radial-gradient(40%_70%_at_10%_100%,rgba(255,120,0,0.25),transparent_70%)]" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-[28px] font-semibold leading-tight tracking-tight sm:text-[36px]">
                Find out which posts actually make you money.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[15px] text-white/70">
                We&rsquo;re setting up sellers in small groups and helping each one get their first sale traced.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/waitlist" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100">Join the waitlist</Link>
                <Link href="/pricing" className="inline-flex rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">See pricing</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
