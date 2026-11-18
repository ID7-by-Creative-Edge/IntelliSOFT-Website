# Backup: the flat "Health Area" version of /work (2026-11-17)

Before this backup, every project had one "Health Area" value from a flat list of 13 names (Cancer, Electronic medical
records, Interoperability, ...), which was derived from the Project Profiles doc's categories and sub-categories.
On 2026-11-17 the site was changed to the doc's own eight categories, with sub-categories under
"Disease and Program-Specific Digital Solutions". These copies are the files as they were just before that change
(they already include the ten projects added the same day).

## To go back

From the repo root, copy the files back over the live ones, then reseed the local CMS:

    cp docs/backups/2026-11-17-flat-health-areas/web/src/content/*.ts web/src/content/
    cp docs/backups/2026-11-17-flat-health-areas/web/src/components/work/ProjectExplorer.tsx web/src/components/work/
    cp docs/backups/2026-11-17-flat-health-areas/web/src/styles/20-work.css web/src/styles/
    # also delete web/src/lib/project-areas.ts and its test, and remove it from the "test" script in web/package.json
    export MSYS_NO_PATHCONV=1
    node scripts/make-seed-json.mjs
    docker compose cp seed/content.json cms:/tmp/seed/content.json
    docker compose exec -T cms node seed-from-fallback.js /tmp/seed

then purge the web cache (POST /api/revalidate with the x-revalidate-secret header).
