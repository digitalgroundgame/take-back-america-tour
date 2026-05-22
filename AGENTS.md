# AGENTS.md

## Project Context

This is a new Next.js App Router project using Keystatic for GitHub-backed content management.

Primary stack:

- Next.js 15 with the App Router under `app/`
- React 19
- Keystatic via `@keystatic/core` and `@keystatic/next`
- Event content stored in `events/*.yaml`
- pnpm lockfile present; use pnpm for package operations

Keystatic docs to follow:

- Introduction: https://keystatic.com/docs/introduction
- GitHub mode: https://keystatic.com/docs/github-mode
- Next.js real-time previews with draft mode: https://keystatic.com/docs/recipes/real-time-previews

## Commands

Use these commands from the repository root:

```sh
pnpm dev
pnpm build
pnpm start
```

There is no test script yet. If tests are added, document the command here and run the narrowest relevant checks before handing work back.

Only run `pnpm build` for risky changes, such as route/layout changes, Keystatic schema or reader changes, dependency/config updates, or TypeScript-heavy refactors. For small copy, style-only, content-only, or constant-only edits, skip the build unless there is a specific reason to suspect breakage.

## Repository Layout

- `keystatic.config.ts` defines the Keystatic schema and storage mode.
- `app/api/keystatic/[...params]/route.ts` exposes Keystatic API routes.
- `app/keystatic/` contains the Keystatic admin UI route.
- `app/reader.ts` centralizes Keystatic Reader API access.
- `app/(site)/` contains public site routes and layout.
- `app/components/event-list.tsx` renders event cards.
- `events/` contains YAML event entries.

## Keystatic Direction

This project is configured for Keystatic GitHub mode against `digitalgroundgame/take-back-america-tour`.

When maintaining GitHub mode:

- Keep `keystatic.config.ts` storage set to `kind: 'github'`.
- Keep the repository explicitly set as `digitalgroundgame/take-back-america-tour` unless the GitHub repo moves.
- Keep GitHub authentication values in environment variables, not committed files.
- For local first-run setup, leave `.env` absent and visit `/keystatic` in development so Keystatic can show the setup screen and offer `Create GitHub App`.
- The setup flow writes generated values to `.env` after GitHub redirects back.
- Expect these generated/required values for production/deployed builds:
  - `KEYSTATIC_GITHUB_CLIENT_ID`
  - `KEYSTATIC_GITHUB_CLIENT_SECRET`
  - `KEYSTATIC_SECRET`
  - `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`
- Only collaborators with write access to the GitHub repository should be able to use the admin UI.

## Draft Mode Previews

Real-time previews should use Next.js draft mode and Keystatic preview URLs.

Expected implementation shape:

- Add a route like `app/preview/start/route.ts` that:
  - reads `branch` and `to` query params,
  - enables `draftMode()`,
  - stores the selected Keystatic branch in a cookie such as `ks-branch`,
  - redirects to the requested frontend page.
- Add a route like `app/preview/end/route.ts` that:
  - validates same-origin POST requests,
  - disables `draftMode()`,
  - clears the Keystatic branch cookie,
  - redirects back to the referring page.
- Add `previewUrl` entries to Keystatic collections/singletons, for example:

```ts
previewUrl: '/preview/start?branch={branch}&to=/{slug}',
```

- Update `app/reader.ts` so reads are draft-aware:
  - use the local `createReader(process.cwd(), keystaticConfig)` path for normal published/static reads,
  - use `createGitHubReader` with the selected branch when draft mode is enabled,
  - read the GitHub token from the Keystatic GitHub access token cookie when available.
- After making the reader a factory function, update call sites to call `reader()` before accessing collections.

## Coding Guidelines

- Prefer the existing App Router and server component patterns already in `app/`.
- Keep content schema changes in `keystatic.config.ts`.
- Keep reader/storage concerns in `app/reader.ts` or a clearly named helper if the logic grows.
- Do not commit `.env` files or generated GitHub secrets.
- Avoid broad refactors while the project structure is still small.
- When changing preview, reader, schema, or routing behavior, verify both `pnpm build` and a local `pnpm dev` admin/content flow when practical.

## Handoff Notes

If repository details are still unknown, leave placeholders obvious and document what must be replaced. Do not invent the GitHub owner/name, app slug, callback URL, or secret values.
