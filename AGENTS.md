# Project instructions

Use these defaults for new Daric Teske projects. Follow project-specific decisions and the user's current instructions. When extending an existing project, preserve its toolchain and conventions unless the task calls for a migration.

## Stack and tooling

- Use pnpm for JavaScript and TypeScript projects. Pin the Node.js and pnpm versions used locally and in CI, commit `pnpm-lock.yaml`, and install with `pnpm install --frozen-lockfile` in CI. Use TypeScript for new projects.
- Default to React 19 or newer with Vite for new web frontends. Use Astro when a project is primarily static content and benefits from minimal client-side code. A backend-only service can skip the frontend stack.
- For new React apps, prefer `@ui-sdk/react` and `@ui-sdk/core` when the project needs component primitives. Follow the `ui-sdk` skill if installed. Read `node_modules/@ui-sdk/react/docs/llms.txt` before using the SDK. Before building a component, also search `docs/core.md` by heading and read `docs/rendering.md` in the same package. Import `@ui-sdk/core/web.css` once in the app entry before project CSS.
- Default to Cloudflare for hosting and deployments. Use Workers for server-side logic, Hono when an API needs a router, and D1 when the project needs a relational database that fits D1. Choose services based on the project's needs.

## Authentication and data

- Use Cloudflare Access for private internal tools when it covers the access model. For personal apps that need end-user accounts, prefer the existing `auth.dteske.dev` service when appropriate. Use **Log in** for the app's sign-in entry point.
- Authorize requests server-side. Scope reads and writes to the owning user or workspace and enforce membership for shared data. Keep identities and access scoped to the app unless cross-app access is explicitly intended.
- Keep secrets in environment bindings or CI secrets. Use separate preview and production resources when a project has persistent data or external side effects.

## Testing and pull requests

- Build broad automated coverage for shipped features. Test business logic and edge cases with unit tests, API and data behavior with integration tests, and critical user flows with browser tests. Cover failure paths, permissions where relevant, and regressions from bug fixes.
- Default to Vitest for unit and integration tests in new Vite projects. Use the project's existing test tools where applicable.
- Use Oxlint for linting and Oxfmt for formatting. Prefer Vite+ for these checks in Vite projects where it fits the existing toolchain. With Vite+, expose `vp check` through a pnpm script. Enable `lint.options.typeAware` and `lint.options.typeCheck` in `vite.config.ts` when it handles TypeScript checks. Keep framework-specific type checks such as `astro check` where needed.
- For standalone tooling, install Oxlint and Oxfmt as dev dependencies and run `oxlint` and `oxfmt --check` in CI. Commit lint and formatting configuration. When adopting the formatter in an existing repo, keep the initial formatting changes in a separate commit from behavior changes.
- Expose CI checks as pnpm scripts. Run formatting in check mode, linting, type checking, automated tests, and the build on every PR and on subsequent pushes to it. Vite+ can combine the static checks when it covers every TypeScript project. Configure CI as required before merging to `main` and use the same scripts locally before opening a PR.

## Delivery

- Set up GitHub Actions for Cloudflare CI/CD. Deploy a Cloudflare preview for each deployable PR, refresh it as new commits land, and publish its unique URL on the PR. Keep preview deployments separate so reviewers can open different PRs at the same time.
- After required checks pass, deploy production to Cloudflare automatically when changes land on `main`.
- Apply database migrations to the target environment before deploying code that depends on them. Use preview data or separate resources, and disable or redirect side effects such as scheduled jobs and outbound email in previews.
- Document local setup, required environment variable names, and how previews, migrations, and production deploys work. Verify the deployed preview and main user flows when access permits.
- Use `teske.sh` for professional and consulting work, and `dteske.dev` for personal projects unless the project specifies another domain.

## Interface

- Read [THEMING.md](THEMING.md) before building or changing an interface. Use [theme.css](src/theme.css) for new branded projects. Set `data-theme="professional"` on `<html>` for `teske.sh` (red and light), or `data-theme="personal"` for `dteske.dev` (red and dark). Map the shared tokens into the existing component system as needed. Keep client branding or an established project theme where applicable.
- Use concise, plain-language copy. Lead with an outcome on marketing pages and make the next action obvious. Verify mobile layouts, keyboard interaction, and relevant loading, empty, error, and success states.

## This project

- Use the professional theme. The shared CSS tokens live in [theme.css](src/theme.css).
- Cloudflare Workers Builds handles previews and production. GitHub Actions runs the required PR checks.
