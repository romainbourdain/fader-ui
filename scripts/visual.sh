#!/usr/bin/env bash
# Screenshot + accessibility tests of every story, in light and dark, inside the pinned
# Playwright container so baselines match CI pixel for pixel. Needs Docker (or OrbStack).
#   bun run test:visual                      compare with the committed baselines
#   bun run test:visual:update               rewrite baselines (review every changed PNG)
# Set SKIP_STORYBOOK_BUILD=1 to reuse an existing storybook-static/.
set -euo pipefail
cd "$(dirname "$0")/.."

IMAGE="mcr.microsoft.com/playwright:v1.66.1-noble"

if [[ "${SKIP_STORYBOOK_BUILD:-0}" != "1" ]]; then
  bun run build:storybook
fi

docker run --rm --ipc=host \
  -v "$PWD":/work -w /work/tests/visual \
  -e CI="${CI:-}" \
  "$IMAGE" \
  bash -c 'npm ci --no-audit --no-fund --loglevel=error && npx playwright test "$@"' _ "$@"
