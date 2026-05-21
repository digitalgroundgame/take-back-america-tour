# Take Back America Tour

Next.js App Router site with Keystatic content editing.

## Setup

```sh
pnpm install
```

## Development

```sh
pnpm dev
```

Admin UI: [http://127.0.0.1:3000/keystatic](http://127.0.0.1:3000/keystatic)

Homepage: [http://localhost:3000](http://localhost:3000)

## Keystatic GitHub Mode

This project is configured to use Keystatic GitHub mode against:

```txt
digitalgroundgame/take-back-america-tour
```

Create a local `.env` from `.env.example`, then visit `/keystatic` while the dev
server is running. Keystatic will walk through creating and installing the
GitHub App for the repository, then populate the required environment variables:

```txt
KEYSTATIC_GITHUB_CLIENT_ID
KEYSTATIC_GITHUB_CLIENT_SECRET
KEYSTATIC_SECRET
NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG
```

Only GitHub users with write access to the repository can use the admin UI.

Production builds also need the Keystatic environment variables present because
the GitHub-mode API route is compiled during `next build`.

## Docker Deployment

Create `.env` from `.env.example`, fill in the Keystatic GitHub App values, then
build and run with Compose:

```sh
docker compose up --build -d
```

The app listens on port `3000` in the container. Set `PORT` in `.env` to change
the host port used by Compose.

Only `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` is passed into the Docker build.
The Keystatic client secret and signing secret are runtime environment variables.
