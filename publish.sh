#!/bin/bash
# Publishes the built site in ./site to adprobd.com. Run as root on the server.
# Backs up the current site first, deletes nothing, and writes as the site's
# own user, never as root.
set -euo pipefail
REPO=AhmedMasum2000000/ad-pro
REF="${1:?commit missing}"
SEARCH="${SEARCH_ROOT:-/home}"
URL="${SITE_URL:-https://adprobd.com}"
SRC="${ARCHIVE_URL:-https://codeload.github.com/$REPO/tar.gz/$REF}"
stop() { echo; echo "STOPPED: $1"; echo "The website was not changed."; exit 1; }

[ "$(id -u)" = 0 ] || stop "this needs the root console"
umask 022
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; chmod 755 "$T"

echo "1/4 Downloading the new site"
curl -fsSL --max-time 120 "$SRC" -o "$T/a.tgz" || stop "download failed"
tar -xzf "$T/a.tgz" -C "$T" --no-same-owner --strip-components=1 || stop "download is damaged"
N="$T/site"
[ -f "$N/index.html" ] && [ -f "$N/.htaccess" ] && [ -f "$N/sitemap.xml" ] || stop "download is incomplete"
[ "$(ls "$N"/*.html | wc -l)" -ge 100 ] || stop "pages are missing from the download"

echo "2/4 Finding the website folder"
curl -fsSL --max-time 30 "$URL/" -o "$T/live.html" || stop "could not read $URL"
D=""; COUNT=0
while IFS= read -r m; do
  d=$(dirname "$m")
  if grep -q 'ad-pro managed deploy' "$m" && cmp -s "$d/index.html" "$T/live.html"; then
    D="$d"; COUNT=$((COUNT+1)); echo "    $d"
  fi
done < <(find "$SEARCH" -maxdepth 6 -type f -name adpro-deploy.txt 2>/dev/null)
[ "$COUNT" = 1 ] || stop "expected 1 website folder, found $COUNT"
O=$(stat -c %U "$D/index.html")
[ "$O" != root ] && [ "$O" != UNKNOWN ] || stop "the site files belong to '$O'"

runuser -u "$O" -- test -w "$D" || stop "user '$O' cannot write to the website folder"

echo "3/4 Backing up the current site"
B="${BACKUP_DIR:-/root}/adprobd-backup-$(date +%Y%m%d-%H%M%S).tgz"
(umask 077; tar -czf "$B" -C "$D" .) || stop "backup failed"
echo "    $B"

echo "4/4 Publishing"
# Images, styles and scripts go first, so no page appears before its files.
undo() { echo; echo "FAILED while copying. To undo: tar -xzf $B -C $D"; exit 1; }
put() { runuser -u "$O" -- tar --no-same-owner --no-same-permissions --no-overwrite-dir -xf - -C "$D"; }
tar -C "$N" --exclude='*.html' -cf - . | put || undo
(cd "$N" && tar -cf - ./*.html) | put || undo
(cd "$N" && find . -type f -print0 | while IFS= read -r -d '' f; do cmp -s "$f" "$D/$f" || exit 1; done) || undo
command -v restorecon >/dev/null && restorecon -R "$D" 2>/dev/null || true

curl -fsSL --max-time 30 "$URL/" -o "$T/after.html" || true
if cmp -s "$T/after.html" "$N/index.html"; then echo; echo "DONE - the new site is live"
else echo; echo "COPIED, but $URL still shows an older page (maybe a cache)"; fi
echo "To undo: tar -xzf $B -C $D"
