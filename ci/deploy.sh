#!/bin/sh
set -e
. ci/env.sh "$1"
docker compose up -d --force-recreate
echo "API ($1) desplegada en el puerto $API_PORT"
