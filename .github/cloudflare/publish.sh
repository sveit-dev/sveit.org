#!/usr/bin/env bash
# Builds the folder Cloudflare publishes: the site's own files and nothing
# else. The README, this folder and the workflows are never copied.
#
# Usage: bash .github/cloudflare/publish.sh [output folder, default dist]
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
out="${1:-$root/dist}"

# What is published. A new top-level file or folder must be added here or to
# not_published below, or the run fails: nothing is left out by accident.
files=(index.html 404.html favicon.svg og-record.png robots.txt sitemap.xml)
dirs=(css js fonts access)
not_published=(README.md .nojekyll .github .gitignore dist)

known=" ${files[*]} ${dirs[*]} ${not_published[*]} "
unknown=0
while IFS= read -r entry; do
  if [[ "$known" != *" $entry "* ]]; then
    echo "publish.sh: '$entry' is in the repository but not in the publish list or the not-published list" >&2
    unknown=1
  fi
done < <(git -C "$root" ls-files | cut -d/ -f1 | sort -u)
[ "$unknown" -eq 0 ] || exit 1

rm -rf "$out"
mkdir -p "$out"
for f in "${files[@]}"; do
  [ -f "$root/$f" ] || { echo "publish.sh: missing file $f" >&2; exit 1; }
  cp "$root/$f" "$out/$f"
done
for d in "${dirs[@]}"; do
  [ -d "$root/$d" ] || { echo "publish.sh: missing folder $d" >&2; exit 1; }
  cp -R "$root/$d" "$out/$d"
done
# Read by Cloudflare as response headers, never served as a file.
cp "$root/.github/cloudflare/_headers" "$out/_headers"

python3 "$root/.github/cloudflare/check_refs.py" "$out"
echo "publish.sh: $(find "$out" -type f | wc -l | tr -d ' ') files in $out"
