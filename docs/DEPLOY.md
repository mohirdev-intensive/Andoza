# Deploy Andoza

The Vercel project is `umarxon7887/modalink`. Its production domain is [modalink-zeta.vercel.app](https://modalink-zeta.vercel.app). The application lives under `projects/modalink` in the Andoza repository. The Vercel project currently accepts CLI deployments while Git integration is pending.

## Build and deploy

1. Check out the intended commit and run `npm ci`, `npm run typecheck`, and `npm run test` in `projects/modalink`. Run the affected browser tests before deploying feature changes.
2. Export the committed application files to a temporary directory. Link that directory to the existing `modalink` project. Keep local environment files outside the upload and use the environment configured in Vercel. Production uses Supabase with `DEMO_MODE` disabled. Environment variable names are listed in [the application settings example](../projects/modalink/.env.example).
3. Record the current production deployment with `vercel inspect https://modalink-zeta.vercel.app` before uploading the next build.
4. Create a production build with domain assignment deferred.

   ```bash
   git_hash=$(git rev-parse HEAD)
   release_dir=$(mktemp -d)
   git archive "$git_hash:projects/modalink" | tar -x -C "$release_dir"
   npx vercel deploy --cwd "$release_dir" --project modalink --scope umarxon7887 \
     --prod --skip-domain --archive=tgz --meta "andozaCommit=$git_hash"
   ```

5. Confirm the deployment is Ready. Check its `/api/health` response for HTTP 200, `ok: true`, `store: "supabase"`, and `demo: false`. Check the changed pages or their page-data endpoints. Use an authorized Vercel browser session for a protected deployment URL. For the 2026-12-26 deployment, public checks ran immediately after promotion because the candidate URL required Vercel authentication.
6. Promote the verified deployment with `vercel promote <deployment-url> --scope umarxon7887`. Check the public domain and health endpoint again.

## Rollback

Run `vercel rollback <previous-production-deployment-url> --scope umarxon7887` to restore the version recorded in step 3. Recheck the public domain with `vercel inspect https://modalink-zeta.vercel.app` and confirm `/api/health` returns HTTP 200. Rollback switches the app deployment. Database migrations and data changes have their own recovery steps.

[Vercel deploy](https://vercel.com/docs/cli/deploy) · [Vercel promote](https://vercel.com/docs/cli/promote) · [Vercel rollback](https://vercel.com/docs/cli/rollback)

## Deployment record

| Date | Commit | Production deployment | Previous production deployment |
|---|---|---|---|
| 2026-12-26 | `4b103d0` | `dpl_AuAVuNn5DMyxd9e1v5udwkaJmNXj` | `https://modalink-6ed31e329-umarxon7887.vercel.app` |

The public domain and all four Community pages returned HTTP 200. The feed, rooms, contests, and news loaders returned their expected response shapes. The health check reported Supabase with demo mode disabled. The signed-out profile loader redirected to sign-in. Authenticated production write flows remain for an account-based smoke test.
