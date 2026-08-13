#!/bin/bash
# Force-load the correct DATABASE_URL from .env, overriding any stale shell value
set -a
. /home/z/my-project/.env
set +a
export DATABASE_URL
cd /home/z/my-project
exec bun run dev
