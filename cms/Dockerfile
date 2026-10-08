# syntax=docker/dockerfile:1
# IntelliSOFT CMS (Strapi 5). Build stage compiles the code and the admin panel; the runtime image runs it.
# Debian (not Alpine) because better-sqlite3 and sharp ship ready-made binaries for it.

FROM node:22-bookworm-slim AS build
# compilers are only a fallback in case a native module has no ready-made binary for this platform
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV NODE_ENV=production
# Strapi wants its secrets to be set even while it only compiles the admin panel. These are throwaway values that exist
# only for this one command (set inline, so they are not stored in the image at all); the real secrets come from
# cms/.env when the container runs.
RUN APP_KEYS="build-a,build-b" API_TOKEN_SALT=build ADMIN_JWT_SECRET=build TRANSFER_TOKEN_SALT=build \
    JWT_SECRET=build ENCRYPTION_KEY=build npm run build

FROM node:22-bookworm-slim
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=1337
WORKDIR /app
COPY --from=build --chown=node:node /app ./
# the two folders that hold your content; docker-compose.yml mounts persistent volumes here
RUN mkdir -p data public/uploads && chown -R node:node data public/uploads
USER node
EXPOSE 1337
CMD ["npm", "run", "start"]
