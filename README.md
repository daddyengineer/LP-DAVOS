# LP-DAVOS

TICAR landing page for Davos, 18–22 January 2027.

This repository contains the Next.js App Router landing page for desktop 1440 and mobile 390, a two-step quote form, unpublished legal routes, SEO metadata with JSON-LD, and a consent banner. Umami loads only after analytics opt-in. Google Ads tags load only after ads opt-in and only when the Ads ID is set. Session recording stays off. Form delivery, invoice generation, and deploy are later work. The site stays `noindex` until legal pages and go-live checks are ready.

Tracking IDs are read from environment variables and are empty until provided:

- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`
- `NEXT_PUBLIC_UMAMI_SCRIPT_URL`
- `NEXT_PUBLIC_GOOGLE_ADS_ID`
- `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`

If a required ID or script URL is missing, that script stays off. See `.env.example`.

Quote submit is not connected to Google Sheet, Telegram, Gmail, or Zoho yet. Privacy, Cookie, and Terms pages exist as unpublished placeholders.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```
