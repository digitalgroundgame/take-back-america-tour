# AGENTS.md

## Project Context

Next.js App Router site with Decap CMS (formerly Netlify CMS) GitHub-backed content editing.

- Next.js 16, React 19, TypeScript
- Decap CMS via `@decap-sdk/decap-cms` and `@decap-sdk/decap-cms-app`
- Content lives in `events/*.md` (frontmatter format) and `creators/*.md` (frontmatter format)
- CMS config in `public/admin/config.yml`
- Admin UI route at `/admin`
- Use `pnpm` for package operations

## Commands

Run from the repository root:

```sh
pnpm dev
pnpm build
pnpm start
```

There is no test script. Run `pnpm build` for route/layout changes, Decap CMS config changes, dependency/config updates, or TypeScript-heavy changes. Skip it for small copy, style-only, or content-only edits unless breakage is plausible.

## Layout

- `public/admin/config.yml` defines Decap CMS collections and configuration.
- `app/admin/page.tsx` renders the Decap CMS admin UI.
- `app/(site)/` contains public site routes and layout.
- `app/components/` contains shared UI components.
- Content is read directly from markdown files using `fs` and `gray-matter`.

## Decap CMS

The project uses GitHub backend against `digitalgroundgame/take-back-america-tour`.

- CMS config uses `backend.name: github` with the main branch.
- GitHub OAuth credentials are stored in environment variables (`DECAP_CMS_GITHUB_TOKEN`).
- Do not commit `.env` or GitHub OAuth secrets.
- Only collaborators with write access to the repository should use the admin UI at `/admin`.
- Content files use markdown with frontmatter (`.md` extension, `frontmatter` format).

## Coding Guidelines

- Prefer existing App Router and server component patterns.
- Keep content schema changes in `public/admin/config.yml`.
- Content files use frontmatter format; parse with `gray-matter` when reading.
- Avoid broad refactors; keep changes scoped to the request.
- Only use the theme colors defined in css (no transparency), unless authorized. 

## Adding content

# New creator entry

Convert the profile image to a webp. If social links are not supplied, search the internet for confirmed social links for the creator. Correct spelling and grammar in the biography.

## Testing

Don't  start your own dev server, check for existing running server instance and skip if one isn't running.
