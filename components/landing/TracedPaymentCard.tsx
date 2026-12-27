import * as React from "react";

const MONO = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace';

/** The product in one glance: a bank payment, its reference code, and the post that brought it. */
export function TracedPaymentCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-[272px] sm:w-[300px] rounded-[20px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_60px_-12px_rgba(0,0,0,0.18)] ${className}`}
      aria-label="Example: a ₦45,000 bank transfer traced to a TikTok post"
    >
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-app-muted">Bank transfer</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Traced
        </span>
      </div>

      <div className="mt-2 text-[30px] font-semibold tracking-[-0.03em] text-app-ink">₦45,000</div>

      <div className="mt-4 space-y-2.5 border-t border-app-border pt-4 text-[13px]">
        <div className="flex items-center justify-between">
          <span className="text-app-muted">Reference</span>
          <span className="text-app-ink" style={{ fontFamily: MONO }}>KHK82</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-app-muted">Came from</span>
          <span className="font-medium text-app-ink">TikTok · Tolu’s post</span>
        </div>
      </div>
    </div>
  );
}
