## Now
Phase 4, local milestone 0.2.1. Andoza tracks the application directly under `projects/modalink/`.
Gemini translation passed through the local app, and prior live analysis and demo sketch-to-render checks passed. Replicate account and model access returned HTTP 200, and no-cost prediction access remains unconfirmed. Finish designer acceptance before business acceptance.
Vercel CLI built a protected preview from Andoza commit `6fe932d` with Supabase variables. Preview acceptance and GitHub App access for automatic deployments are pending.

## Open
- [ ] Confirm Replicate trial access for an image-to-image model and verify a designer sketch-to-render
- [ ] Complete the designer acceptance checks before starting the business acceptance checks
- [ ] Verify the protected Vercel preview using an authorized Vercel account and staging configuration
- [ ] Grant the Vercel GitHub App access to `mohirdev-intensive/Andoza`, connect the existing Vercel project to `main`, and verify a deployment from Andoza
- [ ] Confirm the staging environment and complete first-release acceptance checks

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
