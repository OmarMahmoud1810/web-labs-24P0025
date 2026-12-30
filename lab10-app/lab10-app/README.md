# Todos — Lab 10 app

A small full-stack todos app: a React frontend and an Express + MongoDB backend.
Built for CSE343 Web Development, Lab 10 (Docker, Railway, CI/CD).

## Structure

- `server/` — Express + Mongoose API (port 5000)
  - `GET /api/health` → `{ "status": "ok" }`
  - `GET /api/todos`, `POST /api/todos`, `PATCH /api/todos/:id`, `DELETE /api/todos/:id`
- `client/` — React + Vite app (port 3000 in dev)

## Run locally

```sh
# 1. Database: MongoDB on localhost:27017, or start only the database with:
docker compose up mongo -d

# 2. Backend
cp server/.env.example server/.env
cd server && npm install && npm start

# 3. Frontend (another terminal)
cd client && npm install && npm run dev
```

Open http://localhost:3000. The Vite dev server proxies `/api` to the backend.

## Run everything in Docker

```sh
docker compose up --build
```

API: http://localhost:5000/api/health

## Tests

```sh
cd server && npm test
```

The health test needs no database. See [LAB10.md](LAB10.md) for the Lab 10
walkthrough (Docker, Railway, CI/CD).
