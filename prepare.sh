#!/bin/bash
# prepare.sh <checkouts...> : installs and builds the content mapper of each
for d in "$@"; do (cd $d && npx -y pnpm@11.9.0 install --frozen-lockfile --ignore-scripts | tail -1 && node node_modules/typescript/bin/tsc -b packages/content-mapper) || exit 1; done
