#!/usr/bin/env bash
# Creates two test branches from main and (optionally) opens PRs for them.
#   test/safe-deps        -> adds a harmless dependency      (checks should PASS)
#   test/vulnerable-deps  -> adds known-vulnerable versions  (checks should FAIL)
#
# Requirements: git, npm. Optional: gh (GitHub CLI) to open the PRs automatically.
# Run from the repository root after main has been pushed to GitHub.

set -euo pipefail

git checkout main
git pull --ff-only

make_branch() {
  local branch="$1"; shift
  local message="$1"; shift
  git checkout -B "$branch" main
  npm install --package-lock-only --ignore-scripts --save-exact "$@"
  git add package.json package-lock.json
  git commit -m "$message"
  git push -u origin "$branch" --force
}

# 1) Harmless change: checks should pass
make_branch test/safe-deps "test: add dayjs (safe dependency)" dayjs@1.11.13

# 2) Known-vulnerable versions: checks should fail
#    lodash 4.17.15  -> high     (e.g. prototype pollution / code injection advisories)
#    minimist 1.2.5  -> critical (CVE-2021-44906 prototype pollution)
make_branch test/vulnerable-deps "test: add vulnerable lodash and minimist" lodash@4.17.15 minimist@1.2.5

git checkout main

if command -v gh >/dev/null 2>&1; then
  gh pr create --base main --head test/safe-deps \
    --title "[TEST] Safe dependency change" \
    --body "Expected result: all PR checks pass." || true
  gh pr create --base main --head test/vulnerable-deps \
    --title "[TEST] Vulnerable dependency change" \
    --body "Expected result: dependency checks fail (high / critical vulnerabilities). Do not merge." || true
else
  echo
  echo "gh CLI not found. Open these two PRs against main on GitHub:"
  echo "  test/safe-deps"
  echo "  test/vulnerable-deps"
fi
