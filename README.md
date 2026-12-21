# GoyishBot

Automated WhatsApp distribution service built with NestJS and
whatsapp-web.js. GoyishBot sends scheduled community messages — including
the daily Sefirat HaOmer count and a daily Tehillim (Mizmor) chapter —
at times computed from real halachic data rather than fixed clock times.

## How it works

- **Dynamic scheduling** — daily sunset for Bnei Brak is fetched from the
  [Hebcal](https://www.hebcal.com) API; distribution runs 24 minutes after
  sunset (Chabad custom), recalculated hourly and on every restart.
- **Early distribution** — Friday and holiday eves are detected
  automatically and messages go out early with an appropriate warning.
- **Fault tolerance** — the last sent day is persisted to a state file, so
  a server restart never causes a duplicate send. A double lock
  (file + memory) guards against double distribution, and a recovery
  window triggers a late send if the server restarts near the target time.
- **Self-healing** — detached-frame errors and session timeouts trigger a
  full WhatsApp client restart; Chromium flags prevent the cloud
  environment from putting the WhatsApp tab to sleep.
- **Monitoring** — hourly heartbeat and startup diagnostics are sent to
  the admin, with detailed logs for every delivery.

## Tech stack

- **Framework:** NestJS (modular providers: Common, Omer, Mizmor, Whatsapp)
- **WhatsApp:** whatsapp-web.js with headless Chromium (Puppeteer)
- **Data:** Hebcal API for zmanim; JSON state file for restart resilience
- **Deployment:** Railway / Render (Dockerfile included)

## Media

Daily images are read from `assets/omer/{dayNumber}.jpg` and
`assets/mizmor/{chapter}.jpg`. If an image is missing, the bot falls back
to a text-only message.

## Configuration

Environment variables (all optional, sensible defaults in
`src/config/bot.config.ts`):

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP port (default `3000`) |
| `OWNER_NUMBER` | Admin WhatsApp number for reports |
| `EARLY_SEND_TIME` | Early distribution time on Friday/holiday eves |
| `SHABBAT_PROTECTION_TIME` | Cut-off guarding against sends into Shabbat |
| `MIZMOR_LINK` | Group invite link included in Mizmor messages |
| `WHATSAPP_CLIENT_ID` | WhatsApp session id (defaults to the legacy id so existing logins survive renames) |

## Run locally

```bash
npm install
npm run start:dev
```

On first run, scan the QR code printed in the logs with WhatsApp
(Linked devices) to authenticate the bot.

## Tests

```bash
npm test
npm run build
```

---

Built by [Meni Levi](https://github.com/meni1221) — Full Stack Developer.
