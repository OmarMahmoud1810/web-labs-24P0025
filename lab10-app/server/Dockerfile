# Lab 10 — backend Dockerfile (from the lab's reading table)
# Build from the server/ folder:
#   docker build -t first-time .
#   docker run -p 5000:5000 --env-file .env first-time

ARG NODE_VERSION=22.21.0
FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV=production
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --omit=dev

USER node
COPY --chown=node:node . .

# EXPOSE only documents the port — it does not open it. The port is published
# with -p when you run the container, and Railway injects its own PORT.
EXPOSE 5000
CMD ["node", "server.js"]
