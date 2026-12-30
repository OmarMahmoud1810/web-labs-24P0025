# Docker — how to run this app in containers

## Build and run the backend alone

```sh
cd server
docker build -t first-time .
docker run -p 5000:5000 --env-file .env first-time
```

`.env` must set `MONGO_URI` (your database).
Inside a container, `localhost` means the container itself, so the
database URL must point at a reachable host — to reach MongoDB running on
your laptop use `host.docker.internal`, or run MongoDB in its own
container with Docker Compose (below).

## Run the API + MongoDB together

```sh
docker compose up --build
```

- API: http://localhost:5000/api/health
- Compass: `mongodb://localhost:27017/lab`

Stop with `Ctrl+C`, then `docker compose down` (add `-v` to delete the
database volume as well).

## Build and run the frontend alone

```sh
cd client
docker build -t todos-client .
docker run -p 3000:80 todos-client
```

## Useful commands

```sh
docker images            # list images
docker ps                # running containers
docker logs -f <name>    # follow a container's output
docker compose down      # stop everything
```

See [LAB10.md](LAB10.md) for the full Lab 10 walkthrough (Railway, CI).
