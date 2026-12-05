#!/bin/sh
# Uso: . ci/env.sh <dev|prod>
# dev  -> rama feature/**  -> puerto 3001
# prod -> rama release/**  -> puerto 4001
case "$1" in
  dev)  export API_PORT=3001 ;;
  prod) export API_PORT=4001 ;;
  *) echo "Uso: $0 <dev|prod>"; exit 1 ;;
esac
export COMPOSE_PROJECT_NAME="taller-api-$1"
