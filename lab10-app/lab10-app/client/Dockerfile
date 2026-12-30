# Lab 10 — frontend Dockerfile: build with Node, serve dist/ with nginx.
# Railway can also serve the built files with its static hosting instead.
# Build:
#   docker build -t todos-client .
# Run:
#   docker run -p 3000:80 todos-client

FROM node:22.21.0-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
# Baked in at build time: the backend's public URL (empty = same origin / proxy).
ARG VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
