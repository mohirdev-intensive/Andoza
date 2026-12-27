# Lessons

One line per mistake that was corrected or gotcha that was found, plus the rule
that prevents it next time. Newest first.

- 2026-12-27 — The README’s Webpack flag skipped the configured Turbopack Tailwind loader. Verify a clean checkout with the documented command and check that the styled UI remains interactive.
- 2026-12-27 — Newly tracked raw prompt logs preserve the hook’s final blank line. Check generated raw logs separately when running a whitespace check and preserve their original contents.
- 2026-12-27 — Checking the raw home-page HTML missed the signed-in dashboard because HomeGate resolves the session in the browser. Verify role-specific dashboard content after hydration.
- 2026-12-26 — Vercel CLI curl generated automation secrets while checking a protected deployment. Use an authorized browser session for this check and revoke any temporary secrets created by verification.
- 2026-12-25 — An older sidebar survey had a designer author and appeared in the new feed. Distinguish Studio work polls by their attached version or image when filtering the feed.
- 2026-12-25 — The Community section links overflowed at 375 px. Let the links wrap and check the viewport edges across all routes that share the navigation.
- 2026-12-25 — The Katalog colour test looked for a collapsed filter. Open the same `Filtrlar` panel a user opens before selecting `Rang`; keep end-to-end selectors aligned with the visible interface.
- 2026-12-25 — Turbopack failed before Playwright could open the app because its CSS worker could not bind a local port. Inspect the web server log before treating a Playwright startup failure as an application regression.
- 2026-12-25 — Work on Studio rendering delayed core user journeys. Verify that users can publish their own work and complete the main collaboration flows before depending on a live AI provider.
- 2026-12-23 — Vercel Git replacement disconnected the old repository before checking access to the new one. Verify the Vercel GitHub App can access the destination repository before switching the production source.
- 2026-12-21 — Switching to AI render during Studio autosave sent three uploads for one drawing. Keep one in-flight sketch save per editor and let render await its version.
- 2026-12-21 — A Studio refresh restored the old mode after a valid render. Pass fresh state to the App Router's History API integration so client URL changes survive a router refresh.

<!--
- YYYY-MM-DD — <what happened> → Rule: <what we do from now on>
  e.g. 2026-12-20 — Deploy failed because .env was missing on the server → Rule: every new env var goes into .env.example in the same commit.
-->
