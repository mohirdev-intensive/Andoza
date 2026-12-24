# Decisions

Every decision someone could question later: a library, database, architecture,
hosting, data format, or an approach tried and rejected. Newest first.
Never edit an old entry: add a new one that supersedes it and say so.

## 2026-12-24 — Use one Replicate prediction per Studio image
Why: The selected Nano Banana 2 model accepts prompts and image references through one endpoint. Submit a prediction once and poll its ID so a slow response does not trigger a second billable creation. Gemini handles translation and structured analysis.
Rejected: Port the previous automatic retry and fallback model configuration. Replicate model access and spending capacity still need confirmation.
Revisit when: An authorized live render demonstrates that a model fallback is required.

## 2026-12-24 — Plan Gemini and Replicate for the designer AI trial
Why: fal.ai rejected a smoke request because the account balance was exhausted. The developer chose Google AI Studio for language and visual analysis and Replicate for image rendering, with no spend available for this trial.
Rejected: Top up fal.ai during this trial. Verify Replicate's account-level free access before submitting an image prediction, and use the existing demo render if free access is unavailable.
Revisit when: The new keys are available and the selected models can be tested with synthetic data.

## 2026-12-24 — Finish designer acceptance before business acceptance
Why: The developer requested the designer flow first, beginning with configuring the existing Anthropic and fal.ai integration. The demo render has passed, while both live AI keys are missing from local development and Vercel Preview.
Rejected: Run the business acceptance checks before verifying the designer's live render.
Revisit when: A designer can save and reopen a real render from a test sketch.

## 2026-12-24 — Use Vercel CLI to build an Andoza preview while Git access is pending
Why: The developer approved a preview of the Andoza app using the existing Vercel project. The CLI used a clean export of `projects/modalink` at `6fe932d` and targeted the preview environment explicitly.
Rejected: Move hosting or reconnect the old ModaLink repository for this preview. The existing project already accepts CLI deployments.
Revisit when: The GitHub organization grants the Vercel App access or production promotion is requested after smoke tests.

## 2026-12-23 — Use Andoza as the production Git source for the existing Vercel project
Why: The developer requested Vercel updates from `mohirdev-intensive/Andoza`, whose `main` contains the application under `projects/modalink`. Reuse the existing project and its production URL.
Rejected: Continue automatic updates from `umarxon7887/modalink`, which is a separate source history.
Revisit when: The GitHub organization grants the Vercel App access. Connect Andoza and verify its production branch and deployment commit.

## 2026-12-22 — Track the ModaLink application directly in Andoza
Why: The developer requested one clone containing the project docs and all application source, tests, and assets. The import uses the verified tree at ModaLink commit `4cca105` and records the previous Git repository in a local migration backup.
Rejected: An embedded repository or submodule would require another repository checkout. Importing the old commit graph would also publish historical objects unrelated to the current source snapshot.
Revisit when: A deployment workflow is activated from the Andoza repository or the archived ModaLink history is needed.

## 2026-12-21 — Prioritize text discovery and still rendering for the first public release
Why: The developer approved the catalog-to-portfolio-to-chat flow and the sketch-to-still-render flow. Text is the required search input for the first release.
Rejected: Requiring voice and reference-image search for the first release. Both remain in the broader product requirements.
Revisit when: The first release is verified and the next discovery milestone is prioritized.

## 2026-12-21 — Improve the existing catalog before changing search infrastructure
Why: The code already supports lexical and vector candidates. The review found concrete gaps in Uzbek apostrophe handling and designer filters. Existing storage adapters can fetch the public evidence in one batch.
Rejected: A new search service or a full hybrid index before measuring query relevance and fixing the existing filter behavior.
Revisit when: Labeled queries or staging measurements show that the existing candidate retrieval misses relevant portfolios or violates the agreed latency target.

## 2026-12-21 — Set sketching and still-image generation as the minimum Studio scope
Why: The developer specified a professional sketch panel and a natural-looking generated still image of the garment, by itself or on a model, for the initial Studio.
Rejected: Including runway video in the minimum Studio scope. The developer described it as part of the broader Studio vision.
Revisit when: The initial sketch tools and still-image acceptance examples are agreed and the next Studio increment is planned.

<!--
## YYYY-MM-DD — <the decision, one line>
Why: <the reason, with the number or evidence that settled it>
Rejected: <alternatives and why not>
Revisit when: <the condition that would change it>
-->
