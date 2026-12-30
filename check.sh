#!/bin/bash
# check.sh <checkout> : CPU s of a full check by the tsc of the checkout, of its corpus and the real components
cd $1/test-workspace; mkdir -p zz; [ -f zz/tsconfig.json ] || { cp ../../vue/*.vue zz/; echo '{ "extends": "../tsconfig.base.json", "include": ["../tsc/**/*", "./*"], "exclude": ["../tsc/_failed_*"] }' > zz/tsconfig.json; }
TIMEFORMAT='%U %S'; { time node ../node_modules/typescript/bin/tsc -p zz --noEmit --pretty false --singleThreaded --runExternalCode > /tmp/check.txt; } 2> /tmp/time.txt; read u s < /tmp/time.txt; echo $(echo "($u + $s) * 1000" | bc) "($(grep -c 'error TS' /tmp/check.txt) errors)"
