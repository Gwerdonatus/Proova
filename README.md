# Proova website

A Next.js (App Router) landing page for Proova with:

- Marketing pages: Home, Tour, Pricing, Trust
- `/waitlist`: one card, styled like the Proova app signup, with two intents:
  - **Free waitlist**: stores the lead and redirects to `/thanks`
  - **Founder access**: stores the lead, then opens checkout (**Paystack** for Nigeria, **Paddle** everywhere else)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Environment variables

Copy `.env.example` → `.env.local` and fill what you need.

### Waitlist lead capture

`WAITLIST_WEBHOOK_URL` (optional)

If set, the app will POST every lead (waitlist + founder) to your webhook endpoint.
If not set, leads are logged to the server console (Vercel logs work too).

### Checkout

- Paystack (Nigeria, ₦79,000 / year): `PAYSTACK_SECRET_KEY`
- Paddle (Africa ex-NG $99 / year, Global $149 / year): `PADDLE_API_KEY`, `PADDLE_PRICE_AFRICA_USD`,
  `PADDLE_PRICE_GLOBAL_USD`, `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`, `NEXT_PUBLIC_PADDLE_ENV`

Displayed prices live in `app/pricing/page.tsx` and `app/waitlist/page.tsx`; keep them in sync.

## Deploy (Vercel)

- Push to GitHub
- Import to Vercel
- Add env vars in Vercel project settings
