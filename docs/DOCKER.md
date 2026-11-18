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

## Deploying to the DigitalOcean droplet

The same files run on the server. This is the full route from an empty droplet to a live site, then how to ship every
later change. Nothing here is automatic: there is no CI pipeline, so a push to GitHub does not update the server until
you run the update steps (D7) on it. Replace `your-domain` and `cms.your-domain` with the real addresses.

```
visitor ──HTTPS──> Caddy (80/443) ──> web  127.0.0.1:3200 ──> cms  127.0.0.1:1337 (private network)
                                                                  │
                                              volumes: cms-data (database), cms-uploads (images)
```

### D1. Prepare the droplet
- Create an Ubuntu 24.04 LTS droplet with at least 2 vCPU and 4 GB of memory (the CMS build needs about 3 GB; add a
  2 GB swap file if you pick a smaller one).
- In DNS, point `your-domain` and `cms.your-domain` (A records) at the droplet's IP.
- Log in as a non-root user with sudo and SSH keys. Then install Docker (official convenience script) and open only
  the web ports:

```
curl -fsSL https://get.docker.com | sudo sh
```
```
sudo usermod -aG docker $USER
```
```
sudo ufw allow OpenSSH && sudo ufw allow 80 && sudo ufw allow 443 && sudo ufw enable
```
Log out and in again so the `docker` group applies, then check `docker compose version`.

### D2. Get the code onto the server
The repository is private, so give the droplet read access with a deploy key: `ssh-keygen -t ed25519` on the droplet,
then add the public key in GitHub (repository Settings > Deploy keys, read-only).

```
git clone git@github.com:ID7-by-Creative-Edge/IntelliSOFT-Website.git intellisoft
```
```
cd intellisoft
```

### D3. Create the two settings files (new secrets, never the local ones)
```
cp cms/.env.example cms/.env
```
```
cp .env.example .env
```
Generate the CMS secrets with `node scripts/make-secrets.mjs` (run it on your laptop and paste the output over the six
secret lines in `cms/.env` on the server, since the droplet has no Node), then edit `.env`:

| Setting | Value on the server |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain` (baked in at build time) |
| `REVALIDATE_SECRET` | a long random string; the Strapi webhook (D7) must send the same one |
| `LEAD_TO_EMAIL`, `SMTP_*` | the contact form's mailbox and mail server |
| `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_CALCOM_LINK` | optional; also baked in at build time |

Keep both files out of git (they already are) and keep a copy of them in a password manager: losing `cms/.env`
makes the database's logins and tokens unreadable.

### D4. Keep the containers private, then start them
In `docker-compose.yml` change the two port lines so only the proxy can reach them:

```
"127.0.0.1:3200:3200"
```
```
"127.0.0.1:1337:1337"
```
Then build and start (the first build takes several minutes) and wait for both containers to say `healthy`:

```
docker compose up -d --build
```
```
docker compose ps
```

### D5. HTTPS with Caddy
Caddy gets and renews the certificates by itself.

```
sudo apt install -y caddy
```
Put this in `/etc/caddy/Caddyfile`, then run `sudo systemctl reload caddy`:

```
your-domain {
    reverse_proxy 127.0.0.1:3200
}

cms.your-domain {
    reverse_proxy 127.0.0.1:1337
}
```
Open `https://cms.your-domain/admin`, register the first administrator, and use a strong password. Anyone who reaches
the admin page can try to log in, so if the editors work from known networks, restrict `cms.your-domain` to them
(or reach the admin through an SSH tunnel and drop the `cms.` block).

### D6. Load the content, then connect publishing
Do this once on a new server, and only then: the seed overwrites anything edited in the admin on those entries
(step 10 above lists the commands, run them on the droplet; `node` is needed for the first one, so run
`node scripts/make-seed-json.mjs` on your laptop and copy `seed/content.json` up with `scp`, or install Node 20 on the
droplet). Afterwards:

1. In Strapi go to Settings > Webhooks and add one for the publish, unpublish and entry events, pointing to
   `http://web:3200/api/revalidate`, with the header `x-revalidate-secret: <REVALIDATE_SECRET>`, so published
   changes appear at once.
2. Optional: Settings > API Tokens > a Read-only token into `.env` as `STRAPI_API_TOKEN` (draft preview only), then
   `docker compose up -d web`.
3. Open `https://your-domain` and click through the home, About, a project and a solution page.

### D7. Shipping a later change
On the droplet, in the project folder:

| What changed | Commands |
|---|---|
| Website code or styles | `git pull` then `docker compose up -d --build web` |
| CMS schema (anything in `cms/src`) | `git pull` then `docker compose up -d --build cms`, wait for `healthy`, then `docker compose up -d web` |
| Content in the fallback files (`web/src/content`) that must reach the CMS | the CMS change above if the schema moved, then the step 10 seed, then revalidate (below). Only for entries nobody has edited in the admin |
| Settings in `.env` | `docker compose up -d` (a `NEXT_PUBLIC_*` value needs `--build web`) |

After a seed, refresh the site's cache. Run it twice, the second time catches pages the first one rebuilt from stale
data:

```
curl -X POST -H "x-revalidate-secret: <REVALIDATE_SECRET>" http://127.0.0.1:3200/api/revalidate
```
Before a risky change take a backup (D8); to roll back, `git checkout <previous commit>` and rebuild the same way.

### D8. Backups
Back up the database and the uploads (step 11 shows the commands) before every deployment and on a schedule (DigitalOcean
weekly droplet backups cover the whole disk; a nightly `docker compose cp` into another location covers the data).
Test a restore once: a backup that was never restored is a guess.

### D9. Before you tell anyone it is live
- `https://your-domain` and `https://cms.your-domain/admin` load with a valid certificate; ports 3200 and 1337 are not
  reachable from outside (`curl http://<droplet-ip>:3200` fails).
- Publishing a change in the admin shows on the site within seconds.
- The contact form sends an email to `LEAD_TO_EMAIL`.
- `cms/.env` and `.env` are saved in the password manager, and a backup has been taken.
- SQLite is fine for a site this size. For PostgreSQL later, set `DATABASE_CLIENT=postgres` and the `DATABASE_*` values.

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
