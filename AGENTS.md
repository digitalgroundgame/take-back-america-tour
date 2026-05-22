# AGENTS.md

## Project Context

Next.js App Router site with Keystatic GitHub-backed content editing.

- Next.js 16, React 19, TypeScript
- Keystatic via `@keystatic/core` and `@keystatic/next`
- Content lives in `events/*.yaml` and `creators/*.yaml`
- Use `pnpm` for package operations

## Commands

Run from the repository root:

```sh
pnpm dev
pnpm build
pnpm start
```

There is no test script. Run `pnpm build` for route/layout changes, Keystatic schema or reader changes, dependency/config updates, or TypeScript-heavy changes. Skip it for small copy, style-only, or content-only edits unless breakage is plausible.

## Layout

- `keystatic.config.ts` defines Keystatic storage and collections.
- `app/api/keystatic/[...params]/route.ts` exposes Keystatic API routes.
- `app/keystatic/` is the Keystatic admin UI route. Keep this path unless Keystatic adds first-class support for a custom admin base path.
- `app/reader.ts` centralizes Keystatic Reader API access.
- `app/(site)/` contains public site routes and layout.
- `app/components/` contains shared UI components.

## Keystatic

The project uses GitHub mode against `digitalgroundgame/take-back-america-tour`.

- Keep storage as `kind: 'github'` unless intentionally changing CMS mode.
- Keep GitHub auth values in environment variables, not committed files.
- Do not commit `.env` or generated GitHub secrets.
- Only collaborators with write access to the repository should use the admin UI.

## Coding Guidelines

- Prefer existing App Router and server component patterns.
- Keep content schema changes in `keystatic.config.ts`.
- Keep reader/storage concerns in `app/reader.ts` unless the logic clearly needs a helper.
- Avoid broad refactors; keep changes scoped to the request.
