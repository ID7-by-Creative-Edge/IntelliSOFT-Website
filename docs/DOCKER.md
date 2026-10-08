# Running the project in Docker

Docker runs the website and the CMS as two containers from one command, the same way on your laptop and on a server
(for example the DigitalOcean droplet). You do not need Node installed on the machine that runs it.

```
browser ──> web  (Next.js, port 3200) ──> cms  (Strapi, port 1337, private network)
                                              │
                                  volumes: cms-data (database), cms-uploads (images)
```

## What was added

| File | What it does |
|---|---|
| `docker-compose.yml` | Starts both containers, wires them together and keeps your content in volumes |
| `web/Dockerfile` | Builds the website into a small image |
| `cms/Dockerfile` | Builds the CMS (and its admin panel) into an image |
| `.env.example` | Template for the website's settings (copy to `.env`) |
| `cms/.env.example` | Template for the CMS secrets (copy to `cms/.env`) |
| `scripts/make-secrets.mjs` | Generates the random secrets the CMS needs |
| `.gitignore` | Keeps `.env` files, the local database and uploads out of git |

## Step by step

### 1. Install and start Docker Desktop
Install Docker Desktop (Windows: use the WSL 2 option when asked), start it, and wait until it says it is running.
Check from a terminal (both commands should print versions, not errors):

```
docker --version
```
```
docker info
```

Tip: building the CMS needs about 3 GB of memory. In Docker Desktop, Settings > Resources, keep at least 4 GB for it.

### 2. Create the CMS secrets
These sign admin logins and API tokens. Never reuse the example values, and never commit this file.

```
copy cms\.env.example cms\.env
```
```
node scripts/make-secrets.mjs
```

Open `cms/.env`, and replace the lines `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`,
`JWT_SECRET` and `ENCRYPTION_KEY` with the lines the script printed. If `cms/.env` already exists from local
development, it works as it is.

### 3. Create the website settings
```
copy .env.example .env
```
Everything in it is optional to start. Fill in `LEAD_TO_EMAIL` and the `SMTP_*` lines when you want the contact form to
send email. `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GTM_ID` are baked into the site when it is built, so if you change
them later, rebuild the website (step 8).

### 4. Build the images
The first build takes several minutes (it downloads and compiles everything). Later builds are much faster.

```
docker compose build
```

### 5. Start everything
```
docker compose up -d
```
Check that both containers are healthy (the CMS takes up to a minute on its first start):

```
docker compose ps
```

### 6. Create your CMS admin account
Open http://localhost:1337/admin and register the first administrator. This is a fresh database, separate from the
one you used with `npm run dev`. Then add content under Content Manager (and **Publish** it). Until you publish
the Homepage, the site shows its built-in placeholder content.

Optional: Settings > API Tokens > create a **Read-only** token, paste it into `.env` as `STRAPI_API_TOKEN`, and run
`docker compose up -d web` to apply it. It is only needed for draft preview; published content is public.

### 7. Open the website
http://localhost:3200

### 8. Everyday commands

| I want to... | Command |
|---|---|
| See what is running | `docker compose ps` |
| Watch the logs | `docker compose logs -f` (add `web` or `cms` to see one) |
| Stop (content is kept) | `docker compose down` |
| Start again | `docker compose up -d` |
| Apply a code change to the website | `docker compose up -d --build web` |
| Apply a code change to the CMS | `docker compose up -d --build cms` |
| Restart one container | `docker compose restart web` |

Stopping with `docker compose down` keeps your database and uploads. Only `docker compose down -v` deletes them
(the `-v` removes the volumes), so be careful with that one.

### 9. Move your existing local content into Docker (optional)
If you already built content with `npm run dev` and want to keep it: with the containers running, copy the database and
uploads in, fix their ownership, and restart the CMS.

```
docker compose cp cms/.tmp/data.db cms:/app/data/data.db
```
```
docker compose cp cms/public/uploads/. cms:/app/public/uploads
```
```
docker compose exec -u root cms chown -R node:node /app/data /app/public/uploads
```
```
docker compose restart cms
```
The `cms/.env` secrets must be the same ones the local database was created with, otherwise logins and API tokens
will not match.

### 10. Fill the CMS with the starting content (optional)
A new CMS is empty, so the site shows its built-in placeholder content. To load that same content into the CMS (so you
can edit it there instead of typing it all in), run these once. They read the built-in content, copy it and the
site's images into the CMS container, and create and publish the entries (homepage, site settings, contact page, the
case studies page and the four case studies with their full stories and images). Re-running is safe: it updates what is
there (so it will overwrite edits you made in the admin to those entries; run it on a fresh CMS).

```
node scripts/make-seed-json.mjs
```
```
docker compose exec -T cms mkdir -p /tmp/seed
```
```
docker compose cp seed/content.json cms:/tmp/seed/content.json
```
```
docker compose cp web/public/images cms:/tmp/seed/
```
```
docker compose cp cms/scripts/seed-from-fallback.js cms:/app/seed-from-fallback.js
```
```
docker compose exec -T cms node seed-from-fallback.js /tmp/seed
```
Notes: the testimonial avatars stay empty because Strapi refuses SVG uploads (add real photos in the admin). Images you
upload in the admin may be any format: the site converts them to WebP when it serves them.
### 11. Back up
Everything that matters is in the two volumes. A simple backup of the database:

```
docker compose cp cms:/app/data/data.db ./backup-data.db
```
and the uploads:
```
docker compose cp cms:/app/public/uploads ./backup-uploads
```

## Putting it on the droplet
The same files work on the server: install Docker there, copy the project (or `git clone` it), create `cms/.env` with
**new** secrets and `.env` with `NEXT_PUBLIC_SITE_URL=https://your-domain`, then run steps 4 and 5. Before going live:

- Put a reverse proxy in front for HTTPS (Caddy is the simplest, it gets certificates automatically) and send your
  domain to port 3200. Expose the CMS admin on its own address (for example `cms.your-domain`) or reach it through an
  SSH tunnel; do not leave port 1337 open to the world unprotected.
- In `docker-compose.yml`, change `"3200:3200"` to `"127.0.0.1:3200:3200"` (and the same for 1337) once the proxy is
  in place, so the containers are only reachable through it.
- Add the publish webhook in Strapi (Settings > Webhooks) pointing to `http://web:3200/api/revalidate` with the header
  `x-revalidate-secret: <REVALIDATE_SECRET>`, so published changes appear at once. See `docs/MAINTENANCE.md`.
- SQLite is fine for a site this size. If you later want PostgreSQL, set `DATABASE_CLIENT=postgres` and the
  `DATABASE_*` values for the CMS.

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| `error during connect` / cannot connect to the Docker daemon | Docker Desktop is not running. Start it and wait for "running". |
| CMS build is killed or exits with code 137 | Not enough memory. Raise Docker Desktop's memory (Settings > Resources) to 4 GB or more. |
| `web` waits forever or says CMS unhealthy | `docker compose logs cms`. Most often `cms/.env` is missing or `APP_KEYS` is empty. |
| Site shows placeholder content | The Homepage entry is not **published** in the CMS, or the CMS is unreachable (`docker compose logs web`). |
| Images uploaded in the CMS look broken | `docker compose logs web`. The site fetches uploads over the private network at `http://cms:1337`; make sure `STRAPI_URL` was not changed. |
| CMS build fails with `TS2345 ... is not assignable to parameter of type 'ContentType'` | You added or changed a content type in `cms/src/api` but the generated type files are out of date. In the `cms` folder run `npx strapi ts:generate-types` (running `npm run develop` once does the same), then rebuild. Commit `cms/types/generated`. |
| Port already in use | Stop the local `npm run dev` servers (ports 3200 and 1337), or change the left-hand numbers under `ports:` in the compose file. |
| Changed `NEXT_PUBLIC_*` but nothing changed | Those are baked in at build time: `docker compose up -d --build web`. |
