#!/bin/bash
# Nightly backup of the ICL website server to Linode Object Storage (set up 19 Dec 2026).
# Uploads to icl-website-backups/website-server/<date>/ and keeps 35 days.
# Restore secrets: openssl enc -d -aes-256-cbc -pbkdf2 -pass file:/root/.icl-backup-pass -in secrets.tgz.enc | tar xz
set -euo pipefail
umask 077
APP=/home/creatives/IntelliSOFT-Website
DEST=icl-backups:icl-website-backups/website-server
STAMP=$(date -u +%F)
WORK=$(mktemp -d /root/icl-backup.XXXX)
trap 'rm -rf "$WORK"' EXIT
DB=$(grep -E '^DATABASE_NAME=' $APP/cms/.env | cut -d= -f2- | tr -d '"')
mysqldump --single-transaction --routines --triggers "$DB" | gzip > "$WORK/db-$DB.sql.gz"
tar -czf "$WORK/cms-uploads.tgz" -C $APP/cms/public uploads
tar -czf "$WORK/server-config.tgz" -C / etc/nginx etc/systemd/system/strapi.service etc/systemd/system/pm2-creatives.service home/creatives/.pm2/dump.pm2 usr/local/bin/icl-backup.sh 2>/dev/null || true
tar -czf - -C / home/creatives/IntelliSOFT-Website/cms/.env home/creatives/IntelliSOFT-Website/web/.env etc/letsencrypt \
  | openssl enc -aes-256-cbc -pbkdf2 -salt -pass file:/root/.icl-backup-pass > "$WORK/secrets.tgz.enc"
(cd "$WORK" && sha256sum * > SHA256SUMS)
rclone copy "$WORK" "$DEST/$STAMP/" --s3-no-check-bucket
rclone delete "$DEST" --min-age 35d --s3-no-check-bucket
rclone rmdirs "$DEST" --leave-root --s3-no-check-bucket
echo "$(date -u +%FT%TZ) backup OK $(du -sh "$WORK" | cut -f1) -> $DEST/$STAMP/"
