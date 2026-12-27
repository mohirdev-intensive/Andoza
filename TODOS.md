## Now
Phase 4, milestone 0.2.1. Community commit `4b103d0` is live at `modalink-zeta.vercel.app` after a CLI release. Keep the current Offers layout. The revision 3 fair detail exports and deployment notes are saved in local commit `7f9002d`. Review the fair detail design before implementation.
Submission audit: public GitHub, production routes, local tests and typecheck verified. The submission checkpoint includes the portfolio, prompt journal and progress report. Submit through the issue form after verifying GitHub main and the release tag.
Vercel currently deploys the app directory by CLI. The Git App needs repository access before automatic deployments can run. Live render and new AI features remain after core acceptance.

## Open

- [ ] Review Gmail code delivery for ModaLink password recovery and define account linking and the existing-account transition before implementation
- [ ] Confirm the minimum fields and upload limits for manual portfolio publishing
- [ ] Repeat dashboard routing and manual portfolio acceptance on staging without AI keys
- [ ] Verify the core catalog, direct chat, profile, organization, and offer flows without AI keys
- [ ] Define the contents of the private business workspace
- [ ] Define acceptance scenarios for community, fairs, contests, media chat, and collaboration
- [ ] Schedule separate releases for groups and channels and for collaborative Studio
- [ ] Verify the protected Vercel preview using an authorized Vercel account and staging configuration
- [ ] Grant the Vercel GitHub App access to `mohirdev-intensive/Andoza`, connect the existing Vercel project to `main`, and verify a deployment from Andoza
- [ ] Complete core staging acceptance before integrating AI catalog search, the sidebar assistant, and live rendering

## Phases
- [ ] 4. Build: stage by stage, VERSION + CHANGELOG + git tag per stage
- [ ] 5. Ship: live URL, docs/DEPLOY.md with rollback steps
- [ ] 6. Reflect: PORTFOLIO.md, ai-log/PROGRESS.md

## Done
- [x] Fork the template (0.0.0)
- [x] Choose the designers and business owners platform (0.0.0)
- [x] Phase 1: first-release scope, PRD, and pending questions (0.0.0)
- [x] Phase 2: search, Studio, and hosting research for the two approved flows (0.0.0)
- [x] Phase 3: document current architecture and stage the approved work (0.0.0)
- [x] Stage 1: improve catalog text search and verify portfolio-to-chat in demo mode (0.1.0)
- [x] Stage 2: complete and verify sketch-to-static-render in demo mode (0.2.0)
- [x] Consolidate application source and project docs in the Andoza repository (0.2.1)
