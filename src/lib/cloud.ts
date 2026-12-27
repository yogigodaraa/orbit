/**
 * Cloud analysis switch.
 *
 * Sending a chat to a hosted model is off unless the build sets
 * NEXT_PUBLIC_ORBIT_CLOUD_ANALYSIS=on. Next.js inlines NEXT_PUBLIC_ values at
 * build time, so the analyze page and the /api/analyze route read the same value.
 *
 * It is off by default because the configured models (claude-sonnet-4-20250514,
 * gemini-2.0-flash) are past their providers' June 2026 retirement dates and the
 * Orbit One plan keeps real chats off hosted endpoints until the privacy checks
 * pass (see ROADMAP.md, Day 24).
 */
export const CLOUD_ANALYSIS_ENABLED = process.env.NEXT_PUBLIC_ORBIT_CLOUD_ANALYSIS === 'on'

export const CLOUD_DISABLED_MESSAGE =
  'Cloud analysis is turned off in this version of Orbit while it moves to on-device analysis. ' +
  'Your chat was not sent anywhere. Try the demo to see a sample dashboard.'
