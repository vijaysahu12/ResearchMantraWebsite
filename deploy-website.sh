#!/usr/bin/env bash
# Deploys the ResearchMantra website (Angular SSR) on the server.
# Usage (from the repo folder, after `git pull` on main):
#   bash deploy-website.sh
# Builds into a staging folder, swaps it into dist/rm-website, restarts the
# systemd service and checks it answers. If the check fails, the previous
# build is put back automatically.
set -Eeuo pipefail
fail() { echo "ERROR: $*" >&2; exit 1; }

service="researchmantra-website"
for cmd in git flock npm sudo systemctl curl; do
  command -v "$cmd" >/dev/null || fail "Missing command: $cmd"
done

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
repo="$(git -C "$script_dir" rev-parse --show-toplevel)"
cd "$repo"
live="$repo/dist/rm-website"

exec 9>/tmp/researchmantra-website-deploy.lock
flock -n 9 || fail "Another website deployment is running."

# The service must be running the build this script replaces.
exec_start="$(systemctl show "$service" -p ExecStart --value)"
[[ "$exec_start" == *"$live/server/server.mjs"* ]] \
  || fail "$service does not run $live/server/server.mjs (ExecStart: $exec_start)"

port="$(systemctl show "$service" -p Environment --value | tr ' ' '\n' | sed -n 's/^PORT=//p')"
port="${port:-4000}"

sudo -v

# Update source.
git symbolic-ref -q HEAD >/dev/null || fail "Check out your deployment branch first."
git diff --quiet && git diff --cached --quiet \
  || fail "Tracked files have local changes. Run 'git status' and clean them up first."
git pull --ff-only
git log -1 --oneline

# Build into a staging folder on the same disk, so the swap is a quick rename.
stage="$(mktemp -d "$HOME/website-build.XXXXXXXX")"
npm ci --include=dev 9>&-
npm run build -- --configuration production --output-path "$stage" 9>&-
[[ -f "$stage/server/server.mjs" ]] || fail "Build did not generate server/server.mjs. Live site untouched."
[[ -d "$stage/browser" ]] || fail "Build did not generate browser/. Live site untouched."

# Swap: old build -> backup, new build -> live.
backup="$HOME/website-backup.$(date +%Y%m%d-%H%M%S)"
mkdir -p "$repo/dist"
if [[ -d "$live" ]]; then mv "$live" "$backup"; fi
mv "$stage" "$live"
echo "Previous build kept at: $backup"

rollback() {
  echo "Health check failed. Rolling back to the previous build..." >&2
  sudo journalctl -u "$service" -n 30 --no-pager >&2 || true
  rm -rf "$live.failed"
  mv "$live" "$live.failed"
  mv "$backup" "$live"
  sudo systemctl restart "$service"
  fail "Rolled back. Failed build left at $live.failed for inspection."
}

sudo systemctl restart "$service"

# Wait up to ~30s for the site to answer.
ok=0
for _ in $(seq 1 15); do
  sleep 2
  code="$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$port/" || true)"
  if [[ "$code" =~ ^(200|301|302)$ ]]; then ok=1; break; fi
done
(( ok )) || { [[ -d "$backup" ]] && rollback || fail "Site not answering on port $port and no backup to roll back to."; }

echo "Service status: $(systemctl is-active "$service"), http://localhost:$port/ -> $code"

# Keep only the 3 newest backups.
ls -1dt "$HOME"/website-backup.* 2>/dev/null | tail -n +4 | xargs -r rm -rf

echo "Website deployed. Check https://researchmantra.in in your browser."
