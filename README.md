This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## RankOnPilot blog integration

The blog listing is available at `/blog`, and published articles use `/blog/[slug]`. Article data is fetched from RankOnPilot and is not stored in an application database.

Copy the RankOnPilot entries from `.env.example` into `.env`, then set the API key, webhook secret, and bearer token from RankOnPilot. `RANKONPILOT_WEBSITE_URL` must be the exact source website registered in RankOnPilot whose posts you want to display. Set `RANKONPILOT_WEBHOOK_URL` to Carix's receiver, `https://www.carix.com/api/rankonpilot`.

The webhook accepts signed `article.publish` events, verifies the bearer token and HMAC signature, and invalidates the cached blog data. Never commit `.env` or expose these credentials in client-side environment variables.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
