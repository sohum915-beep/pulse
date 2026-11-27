# Pulse

A personalized live dashboard: news from public RSS feeds (Google News search + BBC), weather from Open-Meteo. No API keys, no paid services.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173 (the /api/news function is served by the dev server)
npm run build      # type-checks and builds to dist/
```
Requires Node 18+.

## Deploy (free)
1. Create a GitHub repo and push this folder (`git init && git add . && git commit -m "Pulse" && git remote add origin <url> && git push -u origin main`).
2. On vercel.com sign in with GitHub, choose **Add New → Project**, import the repo, keep the defaults (Vite is detected; `api/news.ts` deploys as a serverless function), click **Deploy**.
3. Share the `*.vercel.app` URL.

## How it works
- `api/news.ts`: server-side RSS fetch/parse (avoids browser CORS), cached 4 min at the edge. A failing feed is reported in `failed` and never breaks the rest.
- `src/lib.ts`: storage, duplicate merge (normalized URL + headline similarity → extra "Also:" sources), relevance ranking, Open-Meteo calls.
- `src/App.tsx`: onboarding, weather, feed, polling (default 5 min, paused when the tab is hidden), "N new stories" banner. NEW badges use publication time (under 2h), not discovery time.

## Not yet built
Command Center layout, widget add/remove/reorder, global search, thumbnails, light theme, Framer Motion transitions, notifications, preferred-source and sort settings.
