#!/usr/bin/env bash
set -euo pipefail

export PATH=$PATH:/usr/local/bin:/usr/bin:/bin:~/.nvm/versions/node/$(ls ~/.nvm/versions/node 2>/dev/null | tail -n 1)/bin

APP_DIR="/var/www/html/sistema-pie-cmds"
cd "$APP_DIR"

if [ "${1:-}" != "--apply" ]; then
  git fetch origin main --tags --quiet
  LOCAL=$(git rev-parse HEAD)
  REMOTE=$(git rev-parse origin/main)

  if [ "$LOCAL" != "$REMOTE" ]; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Nuevo cambio detectado ($REMOTE). Actualizando..."
    git reset --hard origin/main
    chmod +x "$APP_DIR/deploy.sh" "$APP_DIR/deploy-produccion/instalar-dmz.sh"
    exec bash "$APP_DIR/deploy.sh" --apply
  fi
  exit 0
fi

(cd "$APP_DIR/backend" && npm ci --quiet && npx prisma generate)
(cd "$APP_DIR/frontend" && npm ci --quiet && npm run build)
cd "$APP_DIR/backend"
pm2 delete pie-cmds-api 2>/dev/null || true
pm2 start src/server.ts --name "pie-cmds-api" --cwd "$APP_DIR/backend" --interpreter ./node_modules/.bin/tsx
pm2 save
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Actualización completada."
