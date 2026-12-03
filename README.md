# Silverstone Leaderboard

A small full-stack sim racing leaderboard built with [Vite+](https://viteplus.dev/), [Void](https://void.cloud/) and [Cloudflare Workers](https://developers.cloudflare.com/workers/), backed by [D1](https://developers.cloudflare.com/d1/).

The demo uses vanilla TypeScript and CSS, with a typed API that retrieves and sorts lap times from a SQLite database.

[View the live demo](https://leaderboard.elianvancutsem.workers.dev/)

## Getting started

You'll need [Vite+](https://viteplus.dev/guide/) installed.

```sh
git clone https://github.com/ElianCodes/lap-leaderboard-demo.git
cd lap-leaderboard-demo
vp install
vpx void prepare
```

Set up the local demo database using the TypeScript seed. This resets local data and reapplies the migrations, so only run it when you're happy to replace the local database:

```sh
vpx void db seed
```

Start the development server:

```sh
vp dev
```

Open `http://localhost:5173` to see the leaderboard, or `/api/laps` to inspect the API response.

## Project structure

```text
db/
  schema.ts
  seed.ts
  migrations/
routes/
  api/
    laps.ts
src/
  laps.ts
  style.css
index.html
vite.config.ts
void.config.ts
```

## Deploying

The live example runs on Cloudflare Workers with D1. The checked-in `void.lock.json` records the resources used by that deployment. Before deploying your own copy, configure your own Cloudflare account and resources rather than reusing the original deployment's resource IDs. See the [Cloudflare integration guide](https://void.cloud/integrations/cloudflare).

```sh
vp check
vpx void deploy --platform cloudflare
```

Local and deployed databases are separate. `void db seed` is local-only. After verifying your deployment target, populate your own demo database with the equivalent SQL:

```sh
vpx void db execute --remote "INSERT OR IGNORE INTO laps (id, driver, time_ms) VALUES (1, 'Alex', 92345), (2, 'Sam', 93120);"
```

## Learn more

- [Vite+ documentation](https://viteplus.dev/guide/)
- [Void documentation](https://void.cloud/guide/)
- [Cloudflare D1 documentation](https://developers.cloudflare.com/d1/)
