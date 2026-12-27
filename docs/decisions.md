# Decisions

Every decision someone could question later: a library, database, architecture,
hosting, data format, or an approach tried and rejected. Newest first.
Never edit an old entry: add a new one that supersedes it and say so.

## 2026-12-27 — Scope the deadline handoff to Community and core demo acceptance
Why: The developer requested a local run and the first two acceptance work items for the submission deadline. Use a fresh local demo store with external service keys blank so both roles can exercise the flows with seeded accounts.
Rejected: Include the remaining phase work in this checkpoint or use production data for local acceptance.
Revisit when: The developer resumes the remaining work. Keep staging acceptance open until the flows run in that environment.

## 2026-12-26 — Use one detail-panel layout for both fair cards
Why: The developer clarified that two current event cards lead to a detail panel and asked to redesign only that panel. Revision 3 uses the same panel structure with each event’s published data and can display appointment suggestions below the programme and stands.
Rejected: Treat booking as a separate design destination for this draft. This supersedes the separate-view design choice for the fair detail scope.
Revisit when: The developer reviews the shared detail panel.

## 2026-12-26 — Show fair participation and meeting booking in separate Canvas views
Why: The developer requested a fair mockup after deciding to retain the current Offers screens. The event view groups participation, programme, and businesses. The registered designer view puts booked meetings before recommended times.
Rejected: Give registration, the countdown, the programme, and booking equal prominence on the first screen.
Revisit when: The developer reviews where the meeting section should open in the application.

## 2026-12-26 — Separate designer discovery from business management in the Offers mockup
Why: Designers compare opportunities by budget and deadline. Business users scan their own offers by status and open them to manage responses. The Canvas draft uses wide cards for designers, a compact table for businesses, and a short offer detail view.
Rejected: Reuse the three-column offer grid across both roles.
Revisit when: The developer reviews the desktop draft and decides how to present the business list on mobile.

## 2026-12-26 — Promote the Andoza Community build through the existing Vercel project
Why: The developer requested a Vercel deploy after pushing main. The modalink project had no Git integration. CLI deployment used only the committed application files, then promoted the Ready build to the existing production domain. Public health and Community routes passed.
Rejected: Rebuild the old production source or create a second hosting project.
Revisit when: The Vercel Git App can access Andoza and the production deployment can be verified from a Git push.

## 2026-12-25 — Manage Community publishing and settings from the profile
Why: The developer approved the four designs and placed post creation, idea room settings, and contest publication under Profile. The profile uses the existing session and organisation membership checks. Manual contest publication works without AI providers.
Rejected: Put a permanent post form or room and contest creation controls in public Community views. Administrator news publication stays outside this delivery.
Revisit when: The developer defines room moderation, changes to published contest settings, and the administrator workflow.

## 2026-12-25 — Use the same visual hierarchy in the feed as in the other Community sections
Why: The developer liked the clarity of the Idea Rooms, Contests, and News mockups. Revision 13 keeps the wide feed and groups post actions and the AI recommendation label into fewer rows.
Rejected: Repeat the comment count in a separate row or give the AI recommendation its own header strip.
Revisit when: The developer reviews the new feed mockup or confirms mobile behavior.

## 2026-12-25 — Use the Andoza shell across the remaining Community screens
Why: The developer asked for a cleaner design after reviewing the feed. Revision 12 preserves common navigation and gives rooms, contests, and news layouts that expose their respective actions and decision-making information.
Rejected: Apply identical feed cards to all three directories.
Revisit when: The developer reviews the three desktop mockups and starts mobile or implementation work.

## 2026-12-25 — Open the feed composer from a dedicated action
Why: The developer questioned the purpose of the persistent composer card and requested a different post creation layout. Revision 10 uses a clear Post yaratish button and shows the text and attachment fields in a dialog.
Rejected: Keep the post editor expanded above every visit to the feed.
Revisit when: The developer reviews the composer mockup and decides on the mobile interaction.

## 2026-12-25 — Present recommended collaborators through their work in the feed
Why: The developer requested a personalised feed that shows suggested collaborators’ portfolio work between posts. Revision 7 uses a full-width recommendation card in the same column as ordinary posts.
Rejected: Keep the poll, contest, rooms, trends, and compact collaborator suggestions in a feed sidebar.
Revisit when: The developer confirms how relevant work is selected and how often suggestions appear.

## 2026-12-25 — Give portfolio images the full post width in the next Community draft
Why: The developer asked for an Instagram-like feed. The revision 6 mockup uses one dominant image per post, with reactions and captions below, while following Andoza’s existing visual system.
Rejected: Keep the revision 5 side-by-side images as the default presentation in the new draft.
Revisit when: The developer reviews the image-led feed and confirms the navigation for posts with multiple images.

## 2026-12-25 — Reorder the existing Community feed in the next Canvas draft
Why: The developer asked to tidy the existing `/hamjamiyat` layout. Revision 5 places section links below the title, starts the feed with the composer, and aligns the supporting cards in one column.
Rejected: Explore another full visual theme for this layout review.
Revisit when: The developer reviews the desktop draft or requests a change to the feed contents.

## 2026-12-25 — Start manual portfolio publishing with one uploaded cover
Why: The Home design requires an upload path that works without AI or a Studio project. The existing upload format and size limits support one PNG or JPG up to 10 MB, a required title, and an optional description. A stable request ID lets retries reuse the same work.
Rejected: Require automatic image analysis before publishing the upload.
Revisit when: The developer confirms whether a portfolio work needs several images or a separate cover selection.

## 2026-12-25 — Pause Community design at Canvas revision 3
Why: The developer did not approve the three explored visual directions and requested a saved branch checkpoint before pausing. Getting feedback on work remains the product goal.
Rejected: Move the three visual concepts forward as implementation candidates. This supersedes the review step in the earlier search-free header decision.
Revisit when: The developer resumes the session and identifies the desired visual direction.

## 2026-12-25 — Keep the designer dashboard focused on current work and activity
Why: The developer approved showing the most recently edited draft, portfolio, and activity on Home. Message and application rows open their corresponding destinations, with a filtered list for grouped unread messages.
Rejected: Duplicate recent offers on the desktop dashboard. New offers stay in the Offers section across devices.
Revisit when: Dashboard actions are implemented and verified on desktop and mobile.

## 2026-12-25 — Explore three Community layouts with a search-free design header
Why: The developer reviewed the initial Canvas layout and requested removing the top search field and redrawing all four Community screens in three distinct styles. Canvas revision 3 shows editorial, workspace, and card-based navigation and preserves feedback as the primary feed action.
Rejected: Recolor the initial layout while preserving the same hierarchy and navigation.
Revisit when: The developer selects a direction for the Community UI.

## 2026-12-25 — Prioritize feedback on design work in Community
Why: The developer confirmed that getting feedback on their work is the primary outcome for designers. The four desktop Canvas frames use shared navigation, with a feedback composer and an A/B poll in the sample feed.
Rejected: Treat finding collaborators or browsing contests as the primary Community outcome.
Revisit when: The developer reviews the feed as the proposed entry screen and confirms posting permissions and the feedback action.

## 2026-12-25 — Use the returning-designer layout for every designer
Why: The developer requested the same dashboard layout for first-time and returning designers. Draft, activity, and portfolio sections use empty states until data exists. Catalog and Community are accessed through navigation.
Rejected: A separate first-time dashboard with temporary Catalog and Community cards.
Revisit when: The shared desktop and mobile layouts are verified with empty and populated accounts.

## 2026-12-25 — Open the designer dashboard after profile setup
Why: The developer approved opening Home immediately after profile setup and on ordinary return visits. New designers can upload a finished work, start a sketch, or explore. Returning designers can resume drafts and open messages or applications.
Rejected: Route ordinary sign-in to Studio first or insert a separate first-upload screen immediately after profile setup.
Revisit when: The dashboard is implemented and first-time and returning-designer journeys can be verified.

## 2026-12-25 — Limit ModaLink password recovery to username accounts
Why: The developer clarified that new ModaLink passwords are only for people who use a ModaLink username and password. Their reset code goes to their verified Gmail address. Google and Telegram accounts use their provider to sign in. This supersedes the earlier provider-based password recovery decision and the proposed first local login during recovery.
Rejected: Create a ModaLink password through the recovery flow for Google and Telegram accounts.
Revisit when: Account linking or migration of existing email-link accounts is specified.

## 2026-12-25 — Start Community design with a proposed feed journey
Why: Existing Community navigation already opens the feed, and the composer supports attaching a portfolio work. Sharing a work and receiving a comment gives the first draft a complete member journey without an AI provider.
Rejected: Draft a new landing page for all Community sections before confirming which screen should open first.
Revisit when: The developer confirms the entry screen and which roles can read and publish posts.

## 2026-12-25 — Verify a recovery Gmail address during username registration
Why: The developer accepted linking and verifying a Gmail address for password recovery during standalone ModaLink username registration. The design places verification after credential entry and before role selection.
Rejected: Leave the recovery address unverified during registration.
Revisit when: The signup flow is implemented and the social-only account username choice is resolved.

## 2026-12-25 — Route one-time password reset codes by account method
Why: The developer chose Telegram delivery for accounts registered through Telegram, and linked Gmail delivery for accounts registered with a ModaLink username and password or Google. The user sets a new ModaLink password after confirming the code.
Rejected: An email-only recovery flow for every account.
Revisit when: Gmail verification for username signups, the Telegram delivery flow, and username setup for social-only accounts are defined.

## 2026-12-25 — Offer three independent registration and sign-in methods
Why: The developer clarified that people can choose a ModaLink username and password, Google, or Telegram for registration and use their chosen method to sign in again. The ModaLink username is separate from Gmail. This supersedes the earlier proposal to require ModaLink credentials after provider registration.
Rejected: Require a new ModaLink username and password after every Google or Telegram registration.
Revisit when: Account recovery, linking additional methods, and migration of existing email-link accounts are defined.

## 2026-12-25 — Isolate Community work in the hamjamiyat branch and simplify the shared header
Why: The developer requested a separate branch for Community design and implementation, starting with removing header search from Home and Studio. The shared topbar decides when to render the form using the current pathname, so the account controls stay available and the catalog keeps its search.
Rejected: Apply separate search visibility rules inside each Home and Studio page, which would duplicate the route logic around a shared component.
Revisit when: Community design and implementation are ready for the developer to merge into main.

## 2026-12-25 — Design sign-in and registration as two paths in one panel
Why: The developer requested login and password for existing accounts, and Google or Telegram registration followed by designer or business role selection. The design proposes creating ModaLink credentials after provider verification and role selection so the returning-user path is available after registration.
Rejected: Keep the current single email-link flow as the new design.
Revisit when: The developer confirms the login identifier, account recovery, and the transition for existing email-link accounts.

## 2026-12-25 — Define the business workspace and release collaboration in two parts
Why: The developer confirmed that the business dashboard is a private workspace. Community, fairs, contests, media chat, and collaboration are all part of product acceptance. Groups and channels share a release, and collaborative Studio has its own release.
Rejected: Ship groups, channels, and collaborative Studio in a single release.
Revisit when: The developer defines the workspace contents, collaborative editing behavior, and the target versions for the two releases.

## 2026-12-25 — Complete the core product before AI integration
Why: The developer identified that render work delayed the portfolio, catalog, and other user journeys. Designers must be able to upload and publish their own work with AI services unavailable. This supersedes the December 21 first-release scope and the December 24 decision to finish live designer rendering before business acceptance.
Rejected: Keep live rendering as a prerequisite for business and core product acceptance. This would continue tying platform progress to an external image provider.
Revisit when: Core staging acceptance passes without AI keys. Define the assistant action list and confirm the search and render acceptance cases before integrating AI.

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
