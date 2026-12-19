# Production backups

Nightly backup of the website server to Linode Object Storage (S3-compatible), set up on 19 Dec 2026.

| File | Installed on the server as | Purpose |
|---|---|---|
| `icl-backup.sh` | `/usr/local/bin/icl-backup.sh` (root, mode 700) | The nightly backup |
| `icl-backup.cron` | `/etc/cron.d/icl-backup` | Runs it at 02:30 UTC (05:30 Nairobi), logging to `/var/log/icl-backup.log` |
| `icl-backup-setup.sh` | run once as root, then removed | Creates the rclone remote and the encryption passphrase file, at hidden prompts |

**Where backups go:** bucket `icl-website-backups` (Washington DC, endpoint `us-iad-18.linodeobjects.com`), under `website-server/<YYYY-MM-DD>/`. Copies older than 35 days are deleted by the script.

**What each night contains:**

- `db-<name>.sql.gz`: MariaDB dump of the Strapi database
- `cms-uploads.tgz`: `cms/public/uploads` (all CMS media)
- `server-config.tgz`: `/etc/nginx` (including the legacy WordPress redirects), the `strapi` and `pm2-creatives` systemd units, the pm2 app list and the backup script itself
- `secrets.tgz.enc`: `cms/.env`, `web/.env` and `/etc/letsencrypt`, encrypted with AES-256 (OpenSSL, PBKDF2)
- `SHA256SUMS`

**Secrets are not in this repo.** The Object Storage access key lives in `/root/.config/rclone/rclone.conf` and the encryption passphrase in `/root/.icl-backup-pass` (both mode 600). Keep copies of the key and the passphrase in the IntelliSOFT password manager: without the passphrase `secrets.tgz.enc` cannot be opened.

## Installing or updating

The cron job runs a **root-owned copy**, not the file in this checkout, because the checkout is writable by a non-root user. After changing a script here, deploy it with:

```bash
sudo install -m 700 scripts/backup/icl-backup.sh /usr/local/bin/icl-backup.sh
sudo install -m 644 scripts/backup/icl-backup.cron /etc/cron.d/icl-backup
```

First-time setup on a new server: `sudo bash scripts/backup/icl-backup-setup.sh` (asks for the access key, secret key and passphrase), then the two `install` lines above, then run `sudo /usr/local/bin/icl-backup.sh` once and check the bucket.

## Restoring

```bash
rclone copy icl-backups:icl-website-backups/website-server/<date>/ ./restore/
cd restore && sha256sum -c SHA256SUMS
gunzip -c db-*.sql.gz | mysql <database>                      # database
tar xzf cms-uploads.tgz -C <app>/cms/public                    # media
openssl enc -d -aes-256-cbc -pbkdf2 -pass file:/root/.icl-backup-pass -in secrets.tgz.enc | tar xz -C /   # .env files + certificates
tar xzf server-config.tgz -C /                                 # nginx, systemd units, pm2 list
```

A full restore was tested on 19 Dec 2026: checksums matched, the secrets decrypted, and the database dump loaded with all 170 tables.
