# Lab 10 — Docker, Railway, CI/CD

This folder is the lab's own app: a React frontend (`client/`, port 3000)
and an Express + MongoDB backend (`server/`, port 5000) with a todos API.
Everything below is already in this folder — the parts that need your
accounts (GitHub, Railway) are steps for you to run, in order.

## What changed for this lab

| File | What it does |
| --- | --- |
| `server/app.js` | The Express app, exported so tests can import it without starting a server or a database. Has `GET /api/health` → `{ "status": "ok" }`, before the routes that need MongoDB. |
| `server/server.js` | Only connects to MongoDB and starts the server. Reads `PORT` and `MONGO_URI` from the environment, listens on `0.0.0.0` (inside a container, `127.0.0.1` would be unreachable), and stops with a clear message if `MONGO_URI` is missing. |
| `server/app.test.js` | Health test (Jest + Supertest). No database needed. Run it with `npm test` in `server/`. |
| `server/package.json` | Added `jest` and `supertest` (dev) and the `"test": "jest"` script. |
| `server/Dockerfile` | From the lab's reading table: `node:22.21.0-alpine`, `npm ci --omit=dev`, `EXPOSE 5000`, `CMD ["node", "server.js"]`. Build from the `server/` folder. |
| `server/.dockerignore` | Keeps `node_modules` and `.env` out of the image. |
| `client/Dockerfile` | Builds the React app with Node and serves `dist/` with nginx (bonus task). |
| `compose.yaml` | `api` + `mongo` (MongoDB 7). `docker compose up --build` runs everything. |
| `server/.env.example` | `MONGO_URI`, `PORT`, `CLIENT_URL`. |
| `.github/workflows/ci.yml` | On every push / pull request to `main`: `npm ci`, `npm test`, and a `docker build` check. **Important:** this file must live at the repo root (`.github/workflows/ci.yml`), not inside `lab10-app/` — GitHub only runs workflows from the repo root, and Railway only shows the "Wait for CI" toggle once it sees such a workflow. |
| `README.Docker.md` | Short Docker reference. |

## What was already checked here

- `npm test` in `server/` — **passes** (`GET /api/health` → 200, `{status: "ok"}`), without any database.
- `npm run build` in `client/` — **passes**.
- `compose.yaml` and `ci.yml` — valid YAML.
- `node --check` on the server files — clean.
- Starting the server without `MONGO_URI` fails with a clear message instead of a Mongoose error.

## What was NOT done here (needs your accounts)

- `docker build` / `docker compose up` — this machine has no Docker. Run Part A on your laptop.
- Pushing to GitHub, the Railway deploy, and the red/green Actions runs — they need your GitHub and Railway logins. Parts B and C are the exact steps.

## Part A — Docker on your laptop

1. Install Docker Desktop for Windows (https://docs.docker.com/desktop/setup/install/windows-install/) and make sure it is running.
2. Build the image (task 1):
   ```sh
   cd server
   docker build -t first-time .
   ```
3. Run it (task 1):
   ```sh
   docker run -p 5000:5000 --env-file .env first-time
   ```
   `.env` must have `MONGO_URI` and comes from `cp .env.example .env`. Open http://localhost:5000/api/health — it must answer `{"status":"ok"}`.
4. Or run API + MongoDB together (task 2), from the project root:
   ```sh
   docker compose up --build
   ```
   - API: http://localhost:5000/api/health
   - Compass: `mongodb://localhost:27017/lab`
   - Stop: `Ctrl+C`, then `docker compose down` (add `-v` to delete the data).

## Part B — Railway (tasks 3–4)

1. Push the `lab10-app` folder into the `labs` repo (branch `main`), so it sits next to the other labs — not as the repo root. Move the CI workflow to the repo root too: `.github/workflows/ci.yml` (GitHub ignores workflows inside a subfolder).
2. On https://railway.com, log in with GitHub → New Project → Deploy from GitHub repo → select the repo.
3. On the project canvas click **+ New → Database → MongoDB**. Railway creates a MongoDB service exposing `MONGO_URL`.
4. Open the backend service → Variables, add:
   - `MONGO_URI` = `${{MongoDB.MONGO_URL}}` (the name before the dot must match your database service's name)
   - Using MongoDB Atlas instead? Paste the Atlas connection string as `MONGO_URI` and allow access from anywhere (`0.0.0.0/0`) under Atlas → Network Access.
5. The backend service's **Root Directory** must be `/lab10-app/server` (Settings → Root Directory), because the repo holds several labs and this backend lives in the `lab10-app/server/` subfolder — that is where the `Dockerfile` is.
6. Settings → Networking → Generate Domain. Open `https://<your-app>.up.railway.app/api/health` — it must answer `{"status":"ok"}`.

## Part C — CI, and the red/green test (tasks 5–6)

1. In the Railway backend service → Settings, turn on **Wait for CI**. (It only appears if the workflow runs on push to the branch Railway deploys — ours does: `on: push: branches: [main]`.)
2. Push once and check the **Actions** tab on GitHub: the `CI` run must be green ✓.
3. Break the test on purpose — in `server/app.test.js`, change `expect(res.statusCode).toBe(200)` to `expect(res.statusCode).toBe(201)`. Commit and push.
4. Watch the Actions run go red ✗, and check Railway: the deployment for that commit is **skipped** (it waits for CI). Take a screenshot of the red run.
5. Change the `201` back to `200`, commit and push. The Actions run goes green ✓ and Railway deploys. Take a screenshot of the green run.
6. Open the Railway URL again and check `/api/health`.

## Bonus — deploy the React frontend as a second Railway service

1. Add a second service from the same repo (**+ New → GitHub Repo**) with Root Directory `/lab10-app/client`.
2. React variables are baked in at build time: set `VITE_API_URL=https://<your-api>.up.railway.app` in the frontend's Variables **before** it builds. (Vite only exposes variables starting with `VITE_`.)
3. Serve the built files with Railway's static website hosting, or with the `client/Dockerfile` (it builds with Node and serves `dist/` with nginx).
4. Generate a domain for the frontend, then set `CLIENT_URL` to that domain on the backend service so CORS allows it.

## Submit

- Your Railway URL (the `https://<your-app>.up.railway.app` domain).
- One screenshot of a green ✓ Actions run and one of a red ✗ run.
