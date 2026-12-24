# Lessons

One line per mistake that was corrected or gotcha that was found, plus the rule
that prevents it next time. Newest first.

- 2026-12-23 — Vercel Git replacement disconnected the old repository before checking access to the new one. Verify the Vercel GitHub App can access the destination repository before switching the production source.
- 2026-12-21 — Switching to AI render during Studio autosave sent three uploads for one drawing. Keep one in-flight sketch save per editor and let render await its version.
- 2026-12-21 — A Studio refresh restored the old mode after a valid render. Pass fresh state to the App Router's History API integration so client URL changes survive a router refresh.

<!--
- YYYY-MM-DD — <what happened> → Rule: <what we do from now on>
  e.g. 2026-12-20 — Deploy failed because .env was missing on the server → Rule: every new env var goes into .env.example in the same commit.
-->
