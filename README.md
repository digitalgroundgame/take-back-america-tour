# Take Back America Tour

Next.js App Router site with Keystatic content editing.

## Setup

```sh
nvm use
pnpm install
```

## Development

```sh
pnpm dev
```

Admin UI: [http://127.0.0.1:4000/keystatic](http://127.0.0.1:4000/keystatic)

Homepage: [http://localhost:4000](http://localhost:4000)

## Keystatic GitHub Mode

This project is configured to use Keystatic GitHub mode against:

```txt
digitalgroundgame/take-back-america-tour
```

For local first-run setup, do not create `.env` manually. Start the dev server:

```sh
pnpm dev
```

Then visit `/keystatic`. Because the GitHub App environment variables are
missing in development, Keystatic will show its setup screen and offer
`Create GitHub App`.

Use the setup screen to:

- leave the deployed app URL blank until the production URL exists,
- enter `digitalgroundgame` as the GitHub organization,
- create the GitHub App,
- grant it access to `digitalgroundgame/take-back-america-tour`.

After GitHub redirects back, Keystatic writes the generated values to `.env`:

```txt
KEYSTATIC_GITHUB_CLIENT_ID
KEYSTATIC_GITHUB_CLIENT_SECRET
KEYSTATIC_SECRET
NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG
NEXT_PUBLIC_SITE_URL
```

Only GitHub users with write access to the repository can use the admin UI.

Production builds also need the Keystatic environment variables present because
the GitHub-mode API route is compiled during `next build`.

## Docker Deployment

After the local Keystatic setup flow creates `.env`, use those same values for
deployment. Build and run with Compose:

```sh
docker compose up --build -d
```

The app listens on port `4000` in the container. Set `PORT` in `.env` to change
the host port used by Compose.

Set `NEXT_PUBLIC_SITE_URL` to the public production origin, for example:

```txt
NEXT_PUBLIC_SITE_URL=https://tba-beta.digitalgroundgame.org
```

On Coolify, the app also falls back to Coolify's predefined `COOLIFY_URL` runtime
variable when `NEXT_PUBLIC_SITE_URL` is not set.

`NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` and `NEXT_PUBLIC_SITE_URL` are passed
into the Docker build. The Keystatic client secret and signing secret are
runtime environment variables.
