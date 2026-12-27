"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Region, WaitlistLead } from "@/lib/types";
import AuthRibbonBg from "@/components/landing/AuthRibbonBg";

import ReactSelect from "react-select";

import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { getCountries, getCountryCallingCode } from "react-phone-number-input/input";
import en from "react-phone-number-input/locale/en.json";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type Plan = "waitlist" | "founder";
type Tier = "nigeria" | "africa" | "global";
type Provider = "paystack" | "paddle";

declare global {
  interface Window {
    Paddle?: {
      Environment: { set: (env: "sandbox" | "production") => void };
      Initialize: (opts: {
        token: string;
        checkout?: { settings?: { displayMode?: "overlay" | "inline"; theme?: "light" | "dark"; locale?: string; allowLogout?: boolean; successUrl?: string } };
      }) => void;
      Checkout: {
        open: (opts: { transactionId: string; settings?: { displayMode?: "overlay" | "inline"; theme?: "light" | "dark"; locale?: string; allowLogout?: boolean; successUrl?: string } }) => void;
      };
    };
    __proovaPaddleInitialized?: boolean;
  }
}

let paddleScriptPromise: Promise<void> | null = null;
function loadPaddleScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.Paddle) return Promise.resolve();
  if (paddleScriptPromise) return paddleScriptPromise;
  paddleScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://cdn.paddle.com/paddle/v2/paddle.js"]');
    if (existing) {
      if (window.Paddle) { resolve(); return; }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Paddle.js")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Paddle.js"));
    document.head.appendChild(script);
  });
  return paddleScriptPromise;
}

const AFRICA_ISO2 = new Set(["DZ","AO","BJ","BW","BF","BI","CM","CV","CF","TD","KM","CG","CD","DJ","EG","GQ","ER","SZ","ET","GA","GM","GH","GN","GW","CI","KE","LS","LR","LY","MG","MW","ML","MR","MU","MA","MZ","NA","NE","NG","RW","ST","SN","SC","SL","SO","ZA","SS","SD","TZ","TG","TN","UG","ZM","ZW"]);

// Countries the Proova app is live in today, and the currency each account uses.
// Mirrors the main app's signup (localize, don't convert).
const EUROZONE = ["AT","BE","HR","CY","EE","FI","FR","DE","GR","IE","IT","LV","LT","LU","MT","NL","PT","SK","SI","ES"];
const LIVE_CURRENCY: Record<string, string> = {
  NG: "NGN",
  US: "USD",
  GB: "GBP",
  ...Object.fromEntries(EUROZONE.map((c) => [c, "EUR"])),
};

function computeTier(c: string): Tier {
  const u = (c || "").toUpperCase();
  if (!u) return "global";
  if (u === "NG") return "nigeria";
  if (AFRICA_ISO2.has(u)) return "africa";
  return "global";
}
function computeProvider(tier: Tier): Provider { return tier === "nigeria" ? "paystack" : "paddle"; }
function computeRegionFromTier(tier: Tier): Region { return tier === "global" ? "global" : "africa"; }

function regionToIso2(region: string | null): string {
  if (region === "nigeria") return "NG";
  return "";
}

// Founder prices (what checkout charges) and the standard annual price after launch.
// Keep in sync with app/pricing/page.tsx.
const PRICES: Record<Tier, { founder: string; standard: string; savings: string }> = {
  nigeria: { founder: "₦79,000 / year", standard: "₦149,000 / year", savings: "Save ₦70,000 every year" },
  africa:  { founder: "$99 / year",     standard: "$199 / year",     savings: "Save $100 every year" },
  global:  { founder: "$149 / year",    standard: "$299 / year",     savings: "Save $150 every year" },
};

function flagEmojiFromISO2(iso2: string) {
  if (!iso2 || iso2.length !== 2) return "";
  const codePoints = [...iso2.toUpperCase()].map((c) => 127397 + c.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

const inputCls =
  "w-full rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-4 focus:ring-gray-900/5";

function FieldLabel({ children, optional }: { children: React.ReactNode; optional?: boolean }) {
  return (
    <div className="mb-1 flex items-center justify-between text-xs font-medium text-gray-800">
      <span>{children}</span>
      {optional ? <span className="font-normal text-gray-500">Optional</span> : null}
    </div>
  );
}

function FieldHint({ children, error }: { children: React.ReactNode; error?: boolean }) {
  return <div className={cx("mt-1 text-[11px]", error ? "font-medium text-red-600" : "text-gray-600")}>{children}</div>;
}

export default function WaitlistPage() {
  const router = useRouter();

  const [plan, setPlan] = React.useState<Plan>("waitlist");
  const [name, setName] = React.useState("");
  const [business, setBusiness] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [whatsapp, setWhatsapp] = React.useState<string>("");
  const [phoneCountry, setPhoneCountry] = React.useState<string | undefined>(undefined);
  const [countryIso2, setCountryIso2] = React.useState<string>("");
  const [payments, setPayments] = React.useState<WaitlistLead["payments"] | "">("");
  const [channel, setChannel] = React.useState<WaitlistLead["channel"] | "">("");
  const [biggestPain, setBiggestPain] = React.useState<WaitlistLead["biggestPain"] | "">("");
  const [notes, setNotes] = React.useState("");

  const [busy, setBusy] = React.useState(false);
  const [bannerMsg, setBannerMsg] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<Record<string, string | null>>({});
  const [portalTarget, setPortalTarget] = React.useState<HTMLElement | null>(null);

  const cardRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    setPortalTarget(document.body);
    const params = new URLSearchParams(window.location.search);
    if (params.get("plan") === "founder") {
      setPlan("founder");
      const iso2 = regionToIso2(params.get("region"));
      if (iso2) {
        setCountryIso2(iso2);
        setPhoneCountry(iso2);
      }
    }
  }, []);

  const paddleReady = !!process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
  const paddleEnv = process.env.NEXT_PUBLIC_PADDLE_ENV === "sandbox" ? "sandbox" : "production";
  const hasCountry = !!countryIso2;

  const tier = React.useMemo(() => computeTier(countryIso2), [countryIso2]);
  const region = React.useMemo(() => computeRegionFromTier(tier), [tier]);
  const provider = React.useMemo<Provider | null>(() => (hasCountry ? computeProvider(tier) : null), [tier, hasCountry]);
  const price = PRICES[tier];
  const liveCurrency = LIVE_CURRENCY[countryIso2.toUpperCase()] || "";

  const countryOptions = React.useMemo(() => {
    const dn = typeof Intl !== "undefined" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;
    return getCountries()
      .map((iso2) => {
        const label = (dn?.of(iso2) || (en as Record<string, string>)[iso2] || iso2) as string;
        const calling = getCountryCallingCode(iso2 as Parameters<typeof getCountryCallingCode>[0]);
        return { value: iso2, label, meta: { flag: flagEmojiFromISO2(iso2), calling } };
      })
      .sort((a, b) => a.label.localeCompare(b.label));
  }, []);

  const selectStyles = React.useMemo(() => ({
    control: (base: any, state: any) => ({
      ...base,
      borderRadius: 999,
      borderColor: errors.country ? "#fca5a5" : state.isFocused ? "#9ca3af" : "#e5e7eb",
      boxShadow: state.isFocused ? "0 0 0 4px rgba(17,24,39,0.05)" : "none",
      padding: "0 6px",
      minHeight: 42,
      backgroundColor: "white",
      cursor: "pointer",
      fontSize: 14,
      "&:hover": { borderColor: "#d1d5db" },
    }),
    menu: (base: any) => ({ ...base, borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 44px rgba(0,0,0,0.12)", border: "1px solid #e5e7eb", zIndex: 9999 }),
    menuPortal: (base: any) => ({ ...base, zIndex: 9999 }),
    menuList: (base: any) => ({ ...base, padding: 6, maxHeight: 280 }),
    option: (base: any, state: any) => ({
      ...base,
      borderRadius: 10,
      fontSize: 14,
      backgroundColor: state.isSelected ? "rgba(17,17,17,0.08)" : state.isFocused ? "rgba(17,17,17,0.04)" : "transparent",
      color: "#111827",
      fontWeight: state.isSelected ? 600 : 400,
      cursor: "pointer",
    }),
    placeholder: (base: any) => ({ ...base, color: "#6b7280", fontWeight: 500 }),
    singleValue: (base: any) => ({ ...base, color: "#111827" }),
    indicatorSeparator: () => ({ display: "none" }),
  }), [errors.country]);

  function setFieldError(key: string, msg: string | null) { setErrors((prev) => ({ ...prev, [key]: msg })); }

  function isWhatsappEmpty(val: string) {
    if (!val) return true;
    return val.replace(/\D/g, "").length < 7;
  }

  function handleCountryChange(opt: any) {
    const v = opt?.value || "";
    setCountryIso2(v);
    setFieldError("country", null);
    setBannerMsg(null);
    setPhoneCountry(v || undefined);
  }

  async function ensurePaddleInitialized() {
    if (!paddleReady) throw new Error("Paddle checkout is not configured yet.");
    await loadPaddleScript();
    if (!window.Paddle) throw new Error("Paddle.js did not load");
    if (!window.__proovaPaddleInitialized) {
      if (paddleEnv === "sandbox") window.Paddle.Environment.set("sandbox");
      window.Paddle.Initialize({ token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN as string, checkout: { settings: { displayMode: "overlay", theme: "light", locale: "en", allowLogout: true } } });
      window.__proovaPaddleInitialized = true;
    }
  }

  async function openPaddleCheckout(transactionId: string) {
    await ensurePaddleInitialized();
    if (!window.Paddle) throw new Error("Paddle is unavailable");
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || window.location.origin;
    window.Paddle.Checkout.open({ transactionId, settings: { displayMode: "overlay", theme: "light", locale: "en", allowLogout: true, successUrl: `${baseUrl}/founder/success?provider=paddle&transaction_id=${encodeURIComponent(transactionId)}` } });
  }

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!business.trim()) e.business = "Add your business or store name.";
    if (!name.trim()) e.name = "Enter your name.";
    if (!countryIso2) e.country = "Choose your country.";
    if (!email.trim()) e.email = "Enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = "Enter a valid email.";
    if (!isWhatsappEmpty(whatsapp) && !isValidPhoneNumber(whatsapp)) {
      e.whatsapp = "Number looks incomplete. Include the country code, or clear it to skip.";
    }
    setErrors(e);
    const first = Object.values(e)[0];
    if (first) setBannerMsg(first);
    return !first;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setBannerMsg(null);
    if (!validate()) return;

    const lead: WaitlistLead = {
      name: name.trim(),
      business: business.trim() || undefined,
      email: email.trim(),
      whatsapp: isWhatsappEmpty(whatsapp) ? undefined : whatsapp.trim(),
      country: countryIso2 || undefined,
      region,
      payments: payments || undefined,
      channel: channel || undefined,
      biggestPain: biggestPain || undefined,
      notes: notes.trim() || undefined,
      tier,
      provider: provider || undefined,
      plan: plan === "founder" ? "founder_annual" : "waitlist",
    };

    setBusy(true);
    try {
      const r = await fetch("/api/waitlist", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lead, intent: plan }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data?.error || "Couldn’t join the waitlist. Please try again.");

      if (plan === "waitlist") { router.push("/thanks", { scroll: false }); return; }

      const cr = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: lead.email, name: lead.name, whatsapp: lead.whatsapp, country: countryIso2, intent: "founder" }) });
      const cd = await cr.json();
      if (!cr.ok) throw new Error(cd?.error || "Checkout failed");

      if (cd?.provider === "paystack") {
        if (!cd?.url) throw new Error("Paystack checkout URL missing.");
        window.location.href = cd.url;
        return;
      }
      if (cd?.provider === "paddle") {
        if (!paddleReady) throw new Error("Card checkout isn’t switched on yet. You’re on the list, and we’ll email you as soon as it is.");
        if (!cd?.transactionId) throw new Error("Paddle transaction ID missing.");
        await openPaddleCheckout(cd.transactionId);
        setBusy(false);
        return;
      }
      throw new Error("Unknown checkout provider.");
    } catch (e: any) {
      setBannerMsg(e?.message || "Something went wrong.");
      setBusy(false);
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const countryHint = !countryIso2
    ? "Proova is live in Nigeria, the US, the UK and the eurozone. Amounts are shown natively, never converted."
    : liveCurrency
    ? `Proova is live in your country. Your account will use ${liveCurrency}.`
    : "We’re not live in your country yet. Join anyway and we’ll reach out the moment we are.";

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#f5f5f7] px-4 py-12 sm:py-16">
      <AuthRibbonBg />

      <div className="relative z-10 mx-auto w-full max-w-md">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-900/90 hover:text-gray-900">
          <span aria-hidden>←</span> Back
        </Link>

        {/* Brand */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-soft">
            <Image src="/proova.png" alt="Proova logo" width={96} height={96} className="h-full w-full object-contain" priority />
          </div>
          <div className="text-left">
            <div className="text-lg font-semibold tracking-tight text-gray-950">Proova</div>
            <div className="text-xs text-gray-700">Every sale, traced</div>
          </div>
        </div>

        {/* Card */}
        <div ref={cardRef} className="scroll-mt-6 overflow-hidden rounded-3xl border border-gray-200/80 bg-white/90 shadow-soft backdrop-blur">
          <div className="border-b border-gray-200 px-5 py-5">
            <h1 className="text-lg font-semibold tracking-tight text-gray-900">
              {plan === "founder" ? "Claim a founder spot" : "Join the waitlist"}
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              {plan === "founder"
                ? "Lock the founder rate and get set up personally by the team."
                : "We’re onboarding sellers in small groups. Save your place."}
            </p>
          </div>

          <div className="px-5 py-5">
            {/* Plan toggle */}
            <div className="mb-5 grid grid-cols-2 gap-1 rounded-full border border-gray-200 bg-gray-50 p-1" role="tablist" aria-label="Choose plan">
              {([
                { v: "waitlist", t: "Free waitlist" },
                { v: "founder", t: "Founder access" },
              ] as const).map((o) => (
                <button
                  key={o.v}
                  type="button"
                  role="tab"
                  aria-selected={plan === o.v}
                  onClick={() => { setPlan(o.v); setBannerMsg(null); }}
                  className={cx(
                    "rounded-full px-3 py-2 text-sm font-semibold transition",
                    plan === o.v ? "bg-gray-900 text-white shadow-sm" : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  {o.t}
                </button>
              ))}
            </div>

            {/* Plan summary */}
            {plan === "founder" ? (
              <div className="mb-5 rounded-2xl border border-gray-200 bg-white/70 px-4 py-3">
                {hasCountry ? (
                  <>
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="text-xl font-semibold tracking-tight text-gray-900">{price.founder}</div>
                      <div className="text-xs text-gray-500 line-through">{price.standard}</div>
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-emerald-700">{price.savings} while you stay subscribed</div>
                    <div className="mt-2 text-[11px] text-gray-600">
                      Billed annually through {provider === "paystack" ? "Paystack" : "Paddle"}. 30-day refund.
                    </div>
                  </>
                ) : (
                  <div className="text-xs text-gray-700">Choose your country below to see your founder price.</div>
                )}
              </div>
            ) : (
              <div className="mb-5 rounded-lg border border-gray-200 bg-white/70 px-3 py-2 text-xs text-gray-700">
                Free, no card needed. We’ll email you when it’s your turn to get set up.
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              {bannerMsg ? (
                <div role="alert" className="flex items-start gap-2 rounded-2xl border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                  <span aria-hidden className="mt-0.5">⚠</span>
                  <span>{bannerMsg}</span>
                </div>
              ) : null}

              <div>
                <FieldLabel>Business name</FieldLabel>
                <input
                  className={cx(inputCls, errors.business && "border-red-300")}
                  value={business}
                  onChange={(e) => { setBusiness(e.target.value); setFieldError("business", null); }}
                  placeholder="e.g. Ada Beauty"
                  autoComplete="organization"
                />
              </div>

              <div>
                <FieldLabel>Your name</FieldLabel>
                <input
                  className={cx(inputCls, errors.name && "border-red-300")}
                  value={name}
                  onChange={(e) => { setName(e.target.value); setFieldError("name", null); }}
                  placeholder="Your full name"
                  autoComplete="name"
                />
              </div>

              <div>
                <FieldLabel>Country</FieldLabel>
                <ReactSelect
                  instanceId="country-select"
                  value={countryIso2 ? countryOptions.find((o) => o.value === countryIso2) : null}
                  onChange={handleCountryChange}
                  options={countryOptions as any}
                  placeholder="Choose your country"
                  isSearchable
                  styles={selectStyles as any}
                  menuPortalTarget={portalTarget}
                  menuPosition="fixed"
                  formatOptionLabel={(opt: any) => (
                    <span>{opt.meta?.flag} {opt.label}</span>
                  )}
                />
                <FieldHint error={!!errors.country}>{errors.country || countryHint}</FieldHint>
              </div>

              <div>
                <FieldLabel>Email</FieldLabel>
                <input
                  className={cx(inputCls, errors.email && "border-red-300")}
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setFieldError("email", null); }}
                  placeholder="you@company.com"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                />
              </div>

              <div>
                <FieldLabel optional>WhatsApp</FieldLabel>
                <div className={cx(
                  "rounded-full border bg-white px-4 py-2 text-sm transition focus-within:border-gray-400 focus-within:ring-4 focus-within:ring-gray-900/5",
                  errors.whatsapp ? "border-red-300" : "border-gray-200"
                )}>
                  <PhoneInput
                    international
                    country={phoneCountry as any}
                    onCountryChange={(c: any) => setPhoneCountry(c || undefined)}
                    value={whatsapp}
                    onChange={(v) => { setWhatsapp(v || ""); setFieldError("whatsapp", null); }}
                    placeholder="For setup help only"
                  />
                </div>
                {errors.whatsapp ? <FieldHint error>{errors.whatsapp}</FieldHint> : null}
              </div>

              <details className="group rounded-2xl border border-gray-200 bg-white/70 px-4 py-3">
                <summary className="cursor-pointer list-none text-xs font-medium text-gray-800 marker:hidden">
                  <span className="flex items-center justify-between">
                    Tell us how you sell <span className="font-normal text-gray-500">Optional <span className="inline-block transition group-open:rotate-180">▾</span></span>
                  </span>
                </summary>
                <div className="mt-3 space-y-3">
                  <select className={inputCls} value={channel} onChange={(e) => setChannel(e.target.value as any)}>
                    <option value="">Where do most sales close?</option>
                    <option value="whatsapp">Mostly WhatsApp</option>
                    <option value="dms">Mostly Instagram / TikTok DMs</option>
                    <option value="mixed">Mix of website and DMs</option>
                    <option value="email">Mostly email or calls</option>
                  </select>
                  <select className={inputCls} value={payments} onChange={(e) => setPayments(e.target.value as any)}>
                    <option value="">How do customers pay?</option>
                    <option value="transfer">Mostly bank transfer</option>
                    <option value="cards">Mostly card / online checkout</option>
                    <option value="both">A mix of both</option>
                  </select>
                  <select className={inputCls} value={biggestPain} onChange={(e) => setBiggestPain(e.target.value as any)}>
                    <option value="">What’s the biggest headache?</option>
                    <option value="no_roi">I can’t tell which posts or ads made money</option>
                    <option value="influencer_claims">People who post for me claim sales I can’t check</option>
                    <option value="unattributed_transfers">Transfers come in with no reference</option>
                    <option value="refund_confusion">Refunds make my totals confusing</option>
                  </select>
                  <input className={inputCls} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Anything else? e.g. 20 orders a week, mostly TikTok" />
                </div>
              </details>

              <button
                type="submit"
                disabled={busy}
                className="inline-flex w-full items-center justify-center rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy
                  ? plan === "founder" ? "Opening checkout…" : "Joining…"
                  : plan === "founder" ? "Continue to checkout" : "Join the waitlist"}
              </button>

              <div className="text-center text-sm text-gray-600">
                Not sure yet?{" "}
                <Link className="font-semibold text-gray-900 underline-offset-4 hover:underline" href="/pricing">
                  Compare plans
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Micro-benefits strip (mirrors the app) */}
        <div className="mt-6 grid grid-cols-1 gap-2 text-center text-xs text-gray-700 sm:grid-cols-3 sm:text-left">
          <div className="rounded-lg border border-gray-200 bg-white/70 px-3 py-2">Proof-based revenue</div>
          <div className="rounded-lg border border-gray-200 bg-white/70 px-3 py-2">Transfer &amp; WhatsApp</div>
          <div className="rounded-lg border border-gray-200 bg-white/70 px-3 py-2">Traced vs not traced yet</div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-600">
          Questions? <a className="underline underline-offset-4" href="mailto:hello@proova.app">hello@proova.app</a>
        </div>
      </div>
    </main>
  );
}
