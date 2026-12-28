# Privacy model

Orbit analyses **private conversations**, so this page spells out exactly where your data goes.
It describes the code in this repository. If you use someone else's deployment, they could
have changed it.

## TL;DR

**Cloud analysis is off by default.** Unless a deployment is built with
`NEXT_PUBLIC_ORBIT_CLOUD_ANALYSIS=on`, the analyze page hides the API key panel, a chosen
file is never sent anywhere, and `/api/analyze` answers `503 cloud_disabled` without
reading the request. The bundled demo runs entirely in the browser. The table below
describes what happens when cloud analysis is turned on.

| Data | Where it goes | Stored? |
|---|---|---|
| Your chat export | Browser → Orbit's `/api/analyze` route → Anthropic **or** Google | Not stored or logged by Orbit. The LLM provider's own retention policy applies. |
| Your API key (BYOK) | Saved in your browser's `localStorage`; sent with each analysis request → `/api/analyze` → the provider | Only in your browser. The server uses it for one request and keeps nothing. |
| Analysis result | Provider → `/api/analyze` → your browser | Only in the page's memory. Gone when you close the tab. |
| Page views | Vercel Web Analytics (`@vercel/analytics`) | Anonymous page-view counts. No chat content. |

## Step by step

1. **You pick a file.** The browser reads it locally (`src/app/analyze/page.tsx`).
2. **One POST request** to `/api/analyze` carries `chatText`, `apiKey`, `provider` and
   `relationshipType` as JSON over HTTPS.
3. **The server route** (`src/app/api/analyze/route.ts`):
   - rate-limits by IP (in memory),
   - runs a deterministic stats pass locally (`src/lib/analysis/`). Nothing leaves the server for this step,
   - if the chat is longer than 200,000 characters, keeps the first 150,000 and last 50,000,
   - sends the (possibly truncated) chat plus a system prompt to **one** provider:
     - Anthropic: `https://api.anthropic.com/v1/messages` (key in the `x-api-key` header)
     - Google: `https://generativelanguage.googleapis.com/...:generateContent` (key in the URL query string)
   - returns the provider's JSON plus the computed stats.
4. **Nothing is written to disk, a database, or logs.** The route has no `console.log` calls.
   Your hosting platform (e.g. Vercel) may still keep standard request logs, such as
   URL, status and timing, but not request bodies.

## Why does the key go through the server at all?

Browsers block direct calls to most LLM APIs (CORS), and proxying keeps one
provider-agnostic code path. The trade-off: **you have to trust whoever runs the
deployment** not to log request bodies. If that isn't acceptable, self-host:
`npm install && npm run dev` runs everything on your machine.

## Server-side keys

There are none. Earlier versions fell back to `ANTHROPIC_API_KEY` / `GOOGLE_API_KEY` from the
server environment when a request had no key, which let anyone run analyses on the
deployment's bill. That fallback was removed: a request without the user's own key is refused
with `401 missing_key`, and the server never reads those variables.

## What's in this repository

- No real chat exports are committed. The git history was checked on 2026-10-07, and
  `.gitignore` excludes `/chat_export/` and `*.zip`.
- `src/data/demo.ts` contains a **fictional** "Alex & Sam" sample.

## Reporting a problem

See [SECURITY.md](https://github.com/yogigodaraa/.github/blob/main/SECURITY.md). Please report
privately via **Security → Report a vulnerability**.
