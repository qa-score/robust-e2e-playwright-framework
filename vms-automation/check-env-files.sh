#!/bin/sh

# Check if any staged .env files are about to be committed
if git diff --cached --name-only | grep -E '\.env(\..*)?$'; then
  echo "❌ ERROR: Do not commit .env files!"
  exit 1
fi

exit 0
