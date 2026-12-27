# Day 1 · Run with no provider keys

All inputs below are fictional: twelve lines like `[1/3/26, 21:10:00] B: fictional test message 0`.
Tested on 27 Dec 2026 with `npm run build && npm start`, with no provider keys unless stated.

## Before this change

| Path | What happened |
| --- | --- |
| Demo ("Try Demo") | Runs in the browser from bundled data in `src/data/relationships/*`. No request to `/api/analyze`. |
| Own file, no key in the UI | The page stops before sending and asks for a key. |
| Direct `POST /api/analyze`, no key | `401 missing_key`. With `ANTHROPIC_API_KEY` or `GOOGLE_API_KEY` set on the server, the same request would have been sent to the provider on the deployment's bill. |
| Direct `POST /api/analyze`, malformed body | `400 invalid_body`. |

The route still names `claude-sonnet-4-20250514` and `gemini-2.0-flash`, which the providers list as retired in June 2026.

## After this change

| Path | What happens |
| --- | --- |
| Demo ("Try Demo") | Unchanged, browser only. |
| Own file | The key panel is hidden. Choosing a file shows "Cloud analysis is turned off… Your chat was not sent anywhere." No request is made. |
| Direct `POST /api/analyze`, any body | `503 cloud_disabled`, answered before the body is read. |
| Build with `NEXT_PUBLIC_ORBIT_CLOUD_ANALYSIS=on`, no key in the request, fake keys in the server env | `401 missing_key`. The server keys are ignored: there is no fallback. |

Checks: `npm run lint` (one existing warning in `src/app/page.tsx`), `npx tsc --noEmit` and `npm run build` pass.
The analyze page's click-through flow was not driven in a browser here; the gate is the `CLOUD_ANALYSIS_ENABLED` check at the top of `processFile`.
