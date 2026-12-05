#!/bin/sh
set -e
. ci/env.sh "$1"
docker compose build
