# LP-DAVOS

TICAR landing page for Davos, 18–22 January 2027.

This repository contains the Next.js App Router landing page for desktop 1440 and mobile 390, a two-step quote form, unpublished legal routes, SEO metadata with JSON-LD, and a consent banner. Umami loads only after analytics opt-in. Google Ads tags load only after ads opt-in and only when the Ads ID is set. Session recording stays off. Quote submit posts to `/api/quote`. Google Sheet is the source of truth: if Sheet credentials are missing or the write fails, the visitor is not told the request was delivered, and the confirmation email is not sent. Telegram, Gmail, and Zoho CPaaS stay off when their credentials are missing. Invoice generation and deploy are later work. The site stays `noindex` until legal pages and go-live checks are ready.

Tracking IDs are read from environment variables and are empty until provided:

- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`
- `NEXT_PUBLIC_UMAMI_SCRIPT_URL`
- `NEXT_PUBLIC_GOOGLE_ADS_ID`
- `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`
- `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL`

If a required ID or script URL is missing, that script stays off. The quote conversion fires only after a successful quote submit. The WhatsApp conversion fires on a WhatsApp click. Both conversions stay off until ads consent. See `.env.example`.

Quote delivery reads these environment variables and does not invent values:

- `GOOGLE_SHEETS_SPREADSHEET_ID`
- `GOOGLE_SHEETS_TAB_NAME`
- `GOOGLE_SHEETS_CLIENT_EMAIL`
- `GOOGLE_SHEETS_PRIVATE_KEY`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `GMAIL_NOTIFY_TO`
- `GMAIL_CLIENT_ID`
- `GMAIL_CLIENT_SECRET`
- `GMAIL_REFRESH_TOKEN`
- `ZOHO_CPAAS_API_KEY`
- `ZOHO_CPAAS_FROM_EMAIL`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

Turnstile is used only when both the site key and secret are present. Otherwise the form keeps the honeypot. Privacy, Cookie, and Terms pages exist as unpublished placeholders.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```
