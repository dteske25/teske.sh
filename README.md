# teske.sh

Teske.sh is a software consulting site with a project inquiry form and a private lead and project portal. Inquiries are saved in Cloudflare D1. The portal lists them under **Leads**. Add a project name to a lead to track it under **Projects**. The portal supports lead status, project status, and private notes.

## Local development

Use the Node version in `.node-version` and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm exec wrangler d1 migrations apply DB --local
pnpm exec wrangler dev
```

Open the local Worker URL for the full flow. To test the portal, add `LOCAL_ADMIN_PASSWORD` with a local-only password to the ignored `.dev.vars` file. Open `http://localhost:8787/admin` and enter `admin` and that password. Keep this variable in local development only. `pnpm dev` serves the frontend through Vite and is suitable for layout work.

Before opening a PR, run `pnpm ci:verify`. The `pnpm check` step combines formatting and linting through Vite+ and the build type-checks the React and Worker projects. Use `pnpm format` to fix formatting. The intake suite uses an in-memory D1 instance and a stub email binding.

## Production setup

Cloudflare Workers Builds deploys the `teske-sh` Worker from `main`. On branches with the starter tooling, Workers Builds runs `pnpm ci:verify` before deployment and `pnpm ci:deploy` for production.

1. The `DB` binding in `wrangler.jsonc` points to the production `teske-sh-intake` database. The production deploy command applies pending D1 migrations before deploying the Worker. GitHub Actions checks formatting, linting, types, intake tests, the frontend build, and the Worker bundle.
2. The Teske.sh consulting admin application in Cloudflare Access protects `teske.sh/admin` and `teske.sh/api/admin`. Sign in as `daric@teske.sh` using the emailed one-time code. The homepage and `/api/inquiries` remain public.
3. The Worker uses `ACCESS_ISSUER` and `ACCESS_AUDIENCE` in `wrangler.jsonc` to verify signed Access tokens for the portal page and its API. Update them if the Access application is replaced. Keep `LOCAL_ADMIN_PASSWORD` for local development.
4. After deploy, confirm a signed-out visitor can submit an inquiry and is challenged on `/admin`. Confirm an authorized administrator can see the inquiry and update its project status.

The Worker uses the existing proxied `teske.sh/*` route. New production inquiries are saved before the Worker sends an alert from `leads@alerts.teske.sh` to `info@teske.sh`. Verify that destination in Cloudflare Email Service before deploying. Alerts contain the project type and a link to the portal. Preview builds omit the email binding, so test submissions do not send alerts.

## Pull request previews

Cloudflare Workers Builds runs `pnpm ci:preview` for non-production branches. Each PR gets a branch-specific URL. Previews share the separate `teske-sh-intake-preview` database and apply its pending migrations before publishing. To apply those migrations manually, run from the repository root:

```sh
pnpm exec wrangler d1 migrations apply teske-sh-intake-preview --config wrangler.preview-migrations.jsonc --remote
```

Use sample inquiry details in previews. Production sign-in settings are configured separately, so preview deployments leave the admin portal closed unless Preview-specific access is set up.
