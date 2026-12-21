# Decisions

Every decision someone could question later: a library, database, architecture,
hosting, data format, or an approach tried and rejected. Newest first.
Never edit an old entry: add a new one that supersedes it and say so.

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
