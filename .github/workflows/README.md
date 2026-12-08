# GitHub build, Vercel deploy

Same approach as `aiwisdom-universe`: GitHub Actions builds and checks the site, and only then
uploads the prebuilt output to Vercel with the Vercel CLI. Vercel only unpacks the upload, so it
spends almost no build minutes, and there are no branch or PR previews.

| Workflow | Trigger | What it does |
|---|---|---|
| `ci.yml` | PR into `main`; called by the deploy | `npm ci`, `npm run build`, `scripts/ci/verify-build.mjs`. No Vercel, no secrets. |
| `vercel-production.yml` | push to `main` (merged PR); manual | Quality gate, `vercel pull`, `vercel build --prod`, gate, `vercel deploy --prebuilt --prod`, then a dated GitHub release. |
| `site-health.yml` | Mondays 03:15 UTC; manual | Crawls the live sitemap: 200, indexable, self-canonical, unknown URL is 404. Opens/updates a `site-health` issue on failure. |

Vercel Git deployments are off (`vercel.json` → `"git": { "deploymentEnabled": false }`), so a
merge to `main` deploys only through `vercel-production.yml`.

## One-time setup (before merging the PR that adds this)

1. **Repository secrets** (Settings > Secrets and variables > Actions):
   `VERCEL_TOKEN` (vercel.com > Account Settings > Tokens), `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
   (both in `.vercel/project.json` after `vercel link`, or the project's Settings > General).
2. **Environment** named `production` (Settings > Environments). Add protection rules if you want.
3. **`PUBLIC_CLARITY_ID`** must be readable at build time. It comes from Vercel through `vercel pull`
   unless it is marked Sensitive there; in that case add it as a `production` environment secret.
   The deploy stops if it is missing, because prerendered pages would ship without analytics.
4. Run **Actions > Vercel production > Run workflow** with `mode: dry-run` on the branch. Check the
   "Variables pulled from Vercel" and "ok PUBLIC_CLARITY_ID" lines, then merge.

## What lives where

| Kind of value | Where |
|---|---|
| Runtime secrets (`ZOHO_SMTP_*`, `CONTACT_*`, `BLOCKED_*`) | Vercel only |
| Build-time values (`PUBLIC_*`) | Vercel (non-Sensitive), or `production` environment secret |
| Deploy credentials (`VERCEL_*`) | GitHub repository secrets |

## Run modes (Actions > Vercel production > Run workflow)

- `prebuilt`: build on GitHub, upload the output (default; what a merge uses).
- `dry-run`: build and gate on GitHub, deploy nothing. Safe on any branch.
- `vercel-build`: old path, Vercel builds the source. Fallback if the prebuilt path breaks.

## The pre-deploy gate

`scripts/ci/verify-build.mjs` reads the build output only (no HTTP):

- every sitemap URL is either a prerendered page (HTML exists, not `noindex`, canonical equals
  the sitemap URL) or routed to the server function; anything else would 404 in production;
- the number of prerendered HTML files stays between `MIN_PRERENDERED` and `MAX_PRERENDERED`.

Then the public output is scanned for `OUTPUT_FORBIDDEN` patterns (`[SENSITIVE]`, private keys).
If pages legitimately move between prerendered and on-demand, adjust the min/max.

## Rollback

`vercel rollback` or Instant Rollback in the Vercel dashboard. The weekly site-health run is
the safety net for anything the build cannot know.
