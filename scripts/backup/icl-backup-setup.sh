#!/bin/bash
# One-time setup: rclone remote for Linode Object Storage + encryption passphrase. Prompts are hidden.
set -euo pipefail
umask 077
command -v rclone >/dev/null || apt-get install -y rclone >/dev/null
read -rsp "Object Storage ACCESS key: " AK; echo
read -rsp "Object Storage SECRET key: " SK; echo
read -rsp "Backup encryption passphrase (store it in your password manager): " P1; echo
read -rsp "Repeat passphrase: " P2; echo
[ "$P1" = "$P2" ] || { echo "Passphrases differ, nothing saved."; exit 1; }
mkdir -p /root/.config/rclone
cat > /root/.config/rclone/rclone.conf <<CONF
[icl-backups]
type = s3
provider = Other
endpoint = https://us-iad-18.linodeobjects.com
access_key_id = $AK
secret_access_key = $SK
acl = private
CONF
printf '%s' "$P1" > /root/.icl-backup-pass
chmod 600 /root/.config/rclone/rclone.conf /root/.icl-backup-pass
unset AK SK P1 P2
rclone lsd icl-backups:icl-website-backups >/dev/null && echo "SETUP OK: bucket reachable" || echo "SETUP SAVED, but the bucket check failed"
