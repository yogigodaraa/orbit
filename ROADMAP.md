# Orbit One · 30 days to a free chat recap

> How this file is used: the daily job (`.github/workflows/claude-daily.yml`) fixes a real bug first if it finds one. Otherwise it does the repository part of the first unchecked day below and ticks it once the checks pass. Steps that need a person (volunteers, recordings, publishing, posting, releases) get a "Yogi:" note under the day. Edit this file freely; the job follows it.

Treat Orbit One as the next release of [Orbit](https://github.com/yogigodaraa/orbit). Work in the existing repository. This checklist is a plan, and the features below need testing before you advertise them. Budget one focused session per day. Split any large task over several days and keep the release checks in place.

**Product promise** — Open an exported two-person conversation, understand when and how you talk, and save a recap without signing up or paying for AI.

**Budget** — Aim for $0 in developer-funded model calls. Keep hosting, storage and bandwidth within your existing allowances. Check hosting usage before each launch. Ship the core even if the on-device model never works on your test devices.

## What users get

| Experience              | How it works                                                            | Who pays for inference                                             |
| ----------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Try a fictional chat    | Run a bundled text fixture through the real local parser                | Nobody                                                             |
| Free personal recap     | Browser calculations and plain-language templates, unlimited by Orbit   | Nobody                                                             |
| Optional local AI       | Chrome Prompt API with Gemini Nano on compatible devices, after consent | No developer API bill. User supplies device resources and download |
| Optional cloud analysis | Separate, disabled by default until provider and privacy checks pass    | User's own provider account may be billed                          |

Start with a small WhatsApp text export. Add Instagram only for formats you can demonstrate with fixtures. Skip group chats, ZIP archives, accounts, subscriptions and hosted model infrastructure this month.

## What to reuse and what to change

- [Parser](https://github.com/yogigodaraa/orbit/blob/HEAD/src/lib/analysis/parse.ts) and [statistics](https://github.com/yogigodaraa/orbit/blob/HEAD/src/lib/analysis/stats.ts) already exist. Import parseChat and computeStats directly into the browser path. Check their behaviour against hand-counted examples.
- [Analysis bundle](https://github.com/yogigodaraa/orbit/blob/HEAD/src/lib/analysis/index.ts) also generates attachment estimates and language-model context. Keep those out of the free recap. Message frequency cannot establish affection, intent or relationship health.
- [Current analysis screen](https://github.com/yogigodaraa/orbit/blob/HEAD/src/app/analyze/page.tsx) posts to [the server route](https://github.com/yogigodaraa/orbit/blob/HEAD/src/app/api/analyze/route.ts). Build an independent local path. Never silently fall back to the server.
- That route specifies gemini-2.0-flash and claude-sonnet-4-20250514. [Google](https://ai.google.dev/gemini-api/docs/deprecations) and [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) list June 2026 retirements. Check deployed configuration separately. Remove the public server-key fallback and disable broken options until verified.
- [Google offers free API usage](https://ai.google.dev/gemini-api/docs/pricing), but [its unpaid-service terms](https://ai.google.dev/gemini-api/terms) warn against submitting sensitive, confidential or personal information. Keep real conversations off free hosted endpoints, including when someone supplies a free key.

## Phase 1 · Days 1–5 · Prove the numbers

- [x] **Day 1** — Run the existing app locally with no provider keys. Record the demo and real-file paths using fake text. Disable unsupported cloud options and server-funded calls in the public build. Test a direct request without a key.
  - Done 27 Dec 2026: cloud analysis is off by default, the server-key fallback is gone. Results in [docs/orbit-one/day-01.md](docs/orbit-one/day-01.md).
- [ ] **Day 2** — Create a 20-message fictional WhatsApp fixture with 12 messages from A, eight from B, a midnight crossing and a multiline message. Write expected results by hand.
- [ ] **Day 3** — Test iOS and Android date styles, system notices, ambiguous dates and malformed input. Ask for date order when ambiguous. Show a warning for partial parsing.
- [ ] **Day 4** — Test message shares, active days, reply times and streaks. Document how consecutive messages and overnight gaps count. Hide reply metrics with no observations.
- [ ] **Day 5** — Connect file reading to parseChat and computeStats in a local-only screen. Display total messages and 60/40 shares for the fixture. Reject unsupported group chats clearly.

**Release check** — After loading the page, go offline and analyse the fixture. Check that the counts match and no analysis request is attempted.

## Phase 2 · Days 6–10 · Ship the useful free version

- [ ] **Day 6** — Put “Try a sample” and “Open a chat on this device” first. Keep provider setup off this path. Make the sample exercise the real calculations.
- [ ] **Day 7** — Show message count, active days, busiest hour and median reply time. Use labels A and B by default. Explain each metric beside it.
- [ ] **Day 8** — Add three evidence-based sentences. Handle ties, short chats and missing timestamps. Show the period covered by the export.
- [ ] **Day 9** — Add a clear button, file-size guard and readable error states. Remove chat data from storage, logs, analytics, error reports and URLs. Reset file input and in-memory state on clear.
- [ ] **Day 10** — Test a mobile browser and a desktop browser. Inspect network requests and browser storage using a unique fake message. Publish a small preview only after the privacy checks pass.

**Release check** — A first-time visitor can get three useful observations with no account, API key, trial or model download. Use fictional data for screenshots.

### Example insight rules

| Input                                            | Example wording                                           | Guardrail                                                                     |
| ------------------------------------------------ | --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 12 of 20 messages from A                         | “A sent 60% of the messages in this export.”            | Count only parsed messages                                                    |
| 34 of 100 messages between 8 and 9 pm            | “Your busiest hour was 8–9 pm, with 34 messages.”      | Use export time and handle ties                                               |
| Median reply gap of 18 minutes across 42 replies | “Half of B’s measured replies came within 18 minutes.” | Show sample size and explain the reply rule                                   |
| Longest run of 12 consecutive active dates       | “You exchanged messages on 12 days in a row.”           | Require both people each day for this wording, or say “The chat was active” |

## Phase 3 · Days 11–15 · Make a recap worth sharing

- [ ] **Day 11** — Add day and hour charts. Calculate a separate 7 × 24 grid from message timestamps for a heatmap. Verify the grid totals equal the timestamped message count.
- [ ] **Day 12** — Count conversation starts after more than eight hours of silence. Explain the threshold. Exclude the first message because the export may start mid-conversation.
- [ ] **Day 13** — Add year selection and an all-time view. Compare equal periods only when coverage is adequate. Mark partial years.
- [ ] **Day 14** — Generate one PNG locally. Default to rounded counts and broad time bands. Exclude names, quotes, exact dates, handles and file names. Require a preview before saving.
- [ ] **Day 15** — Ask five volunteers to try the fictional demo. Record where they hesitate and which insight they remember. Never request their chat files.

**Release check** — The PNG works on a phone, contains only selected fields and requires no uploads. Remind people that even aggregate patterns can be identifying.

## Phase 4 · Days 16–20 · Experiment with free on-device AI

- [ ] **Day 16** — Check the [Chrome Prompt API](https://developer.chrome.com/docs/ai/prompt-api) at runtime. If LanguageModel is missing or unavailable, keep the standard recap. Test on a browser without support.
- [ ] **Day 17** — Add “Write a recap on this device”. Explain the initial model download, disk space and device load before starting. Require a click and offer cancel and progress states.
- [ ] **Day 18** — Supply only a small allowlist of computed facts with IDs. Exclude free text, sender names and exact timestamps. Ask the model to choose up to three fact IDs and a tone.
- [ ] **Day 19** — Validate IDs and tone against the allowlist. Render the actual numbers and sentences from trusted templates. Reject invented IDs, duplicates and malformed responses. End the model session.
- [ ] **Day 20** — Compare local AI and the default recap on ten fictional examples. Test cancellation, insufficient resources and model errors. Keep AI optional only if testers prefer it and waiting time is acceptable.

**Release check** — The first recap appears before AI starts. Unsupported devices and failures always retain the complete free experience. If no compatible device is available, leave this experiment off.

**Sample model instruction**

> Choose up to three distinct fact IDs for a short recap. Prefer different topics. Return JSON containing only ids and tone. Use either warm or neutral for tone. Never infer motives, mental health, compatibility or future behaviour.

This first experiment uses AI for selection and tone. The templates control factual wording. If it adds little, remove it and invest in a better chart.

## Phase 5 · Days 21–25 · Harden the release

- [ ] **Day 21** — Test a synthetic large file, measure time and memory, and set a tested size limit. Move parsing into a Web Worker if the interface freezes. Support cancellation.
- [ ] **Day 22** — Test Instagram text variants with fictional fixtures. Publish the accepted format and instructions. Keep unverified formats disabled.
- [ ] **Day 23** — Automate an end-to-end local test that blocks external requests after initial load, catches attempted uploads and checks storage after clearing. Test keyboard controls, contrast and small screens.
- [ ] **Day 24** — Decide whether to retain cloud AI. If retained, check current models and provider terms, use explicit opt-in, show exactly what leaves the device, avoid persistent keys and test errors with mocks. Leave it off if any check is unresolved.
- [ ] **Day 25** — Update the README, privacy page and status badge. Include a fictional screenshot, supported formats, limits, local setup, a data-flow diagram and instructions for reporting bugs without chat content.

**Release check** — Verify the deployed preview separately. Document initial app requests, optional model downloads and any cloud processing separately. Only make privacy claims you have tested.

## Phase 6 · Days 26–30 · Launch and learn

- [ ] **Day 26** — Record a 20-second fictional demo showing file selection, one surprising observation and the share preview. Add it near the top of the README.
- [ ] **Day 27** — Prepare release notes and three contributor tasks covering parser fixtures, chart accessibility and a translation. Give each a test and a clear definition of done.
- [ ] **Day 28** — Release the tested build. Link the live sample and GitHub repository from each other. Share one demo in a community that allows self-promotion. Ask which observation readers found useful.
- [ ] **Day 29** — Review feedback, GitHub visitors, stars, issues and volunteer completion times. Fix the biggest obstacle. Avoid session replay and collecting chat statistics.
- [ ] **Day 30** — Publish a short changelog. Choose next month's focus using the decision rules below. Keep a record of actual spend.

**Suggested launch copy after verification**

> I built Orbit One so you can explore a WhatsApp export without uploading your conversation. See your busiest hour, longest streak and how your conversations start. Try the fictional sample first. No account or AI key required.

## Daily update routine

Duplicate this block each day. Keep the public update to one visible improvement and one question. Use synthetic examples only.

    Day __ / 30 · Date __
    Shipped or learned —
    Evidence (test, screenshot or commit) —
    Still blocked by —
    Tomorrow's smallest change —
    Developer model spend to date —
    Feedback question —

**Example for day 5, once tested** — “Orbit now reads a fictional WhatsApp export in airplane mode. It counted all 20 messages correctly. Tomorrow I’m adding the sample button. Which would you check first, busiest hour or longest streak?”

## How to decide what comes next

- If fewer than four of five volunteers reach a recap unaided, improve import and onboarding before adding models.
- If the same format fails for two testers, prioritise a synthetic reproduction and parser fix.
- If people like the standard recap as much as the AI version, keep the simpler experience.
- If people save the card but hesitate to share, ask what they want hidden. Avoid automatic publishing.
- Review spend weekly. Keep developer-funded inference at zero. Reconsider a paid service only after recurring demand and an explicit budget.

## Bugs fixed

Bugs the daily job found and fixed, newest first.

- None yet.

## Backlog

Ideas from the daily research pass. Yogi decides which become days.

- None yet.
