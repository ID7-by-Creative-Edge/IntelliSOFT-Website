# syntax=docker/dockerfile:1
# IntelliSOFT website (Next.js). Three stages: install, build, and a small runtime image (Next "standalone" output).

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
# NEXT_PUBLIC_* values are written into the JavaScript at build time, so changing them means rebuilding the image.
# STRAPI_URL is needed at build time too: next.config.ts uses it to allow images from the CMS.
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3200
ARG NEXT_PUBLIC_GTM_ID=
ARG NEXT_PUBLIC_CALCOM_LINK=
ARG STRAPI_URL=http://cms:1337
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_GTM_ID=$NEXT_PUBLIC_GTM_ID \
    NEXT_PUBLIC_CALCOM_LINK=$NEXT_PUBLIC_CALCOM_LINK \
    STRAPI_URL=$STRAPI_URL \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3200 \
    HOSTNAME=0.0.0.0 \
    NEXT_TELEMETRY_DISABLED=1
RUN addgroup -S app && adduser -S app -G app
COPY --from=build /app/public ./public
COPY --from=build --chown=app:app /app/.next/standalone ./
COPY --from=build --chown=app:app /app/.next/static ./.next/static
# Next's standalone trace can leave out sharp's native libraries, and without them Next silently serves CMS images
# unconverted (full-size JPEG/PNG instead of WebP). Copying sharp and what it needs guarantees the conversion works.
COPY --from=build --chown=app:app /app/node_modules/sharp ./node_modules/sharp
COPY --from=build --chown=app:app /app/node_modules/@img ./node_modules/@img
COPY --from=build --chown=app:app /app/node_modules/detect-libc ./node_modules/detect-libc
COPY --from=build --chown=app:app /app/node_modules/semver ./node_modules/semver
USER app
EXPOSE 3200
CMD ["node", "server.js"]
