# Renegade Store

Headless Tebex storefront for **Renegade Roleplay**, hosted on Vercel at `store.renegaderp.net`.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (Renegade Ops design tokens)
- Tebex Headless API + Tebex.js checkout
- Zustand cart persistence
- Vercel Postgres + Drizzle (order history via webhooks)

## Local development

1. Copy `.env.example` to `.env.local` and fill in Tebex API keys.
2. Install and run:

```bash
npm install
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Environment variables

See `.env.example` for the full list. Minimum for catalog + cart:

- `NEXT_PUBLIC_TEBEX_PUBLIC_TOKEN`
- `TEBEX_PRIVATE_KEY`
- `NEXT_PUBLIC_SITE_URL`

For order history:

- `POSTGRES_URL`
- `TEBEX_WEBHOOK_SECRET` (optional signature verification)
- Configure Tebex webhook → `https://store.renegaderp.net/api/tebex/webhook`

## Deploy to Vercel

1. Import this repo into Vercel.
2. Set environment variables from `.env.example`.
3. Add custom domain `store.renegaderp.net`.
4. In Tebex Creator: enable Headless API, set webhook URL, configure basket return URLs.

## Tebex setup checklist

- [ ] API keys in Vercel env
- [ ] Webhook pointing to `/api/tebex/webhook`
- [ ] `complete_url` / `cancel_url` handled by `/checkout/complete` and `/checkout/cancel`
- [ ] FiveM + Discord auth enabled in Tebex store settings
