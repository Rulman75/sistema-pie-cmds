#!/usr/bin/env bash
set -euo pipefail

# Script de despliegue productivo en Servidor DMZ CMDS
# Arquitectura: Nginx Reverse Proxy -> PM2 (Node.js :4100) -> PostgreSQL Productivo (bd_pie_cmds)
# Prerequisito: crear previamente /var/www/html/sistema-pie-cmds/backend/.env basado en .env.example

APP_DIR="${APP_DIR:-/var/www/html/sistema-pie-cmds}"

if [ ! -f "${APP_DIR}/backend/.env" ]; then
  echo "ERROR: Falta ${APP_DIR}/backend/.env. Cópialo desde backend/.env.example y configura DATABASE_URL, JWT_SECRET, CORS_ORIGIN y SMTP_*."
  exit 1
fi

echo "=== 1. Instalando dependencias y generando cliente Prisma (Backend) ==="
cd "${APP_DIR}/backend"
npm ci
npx prisma generate
npm run build

echo "=== 2. Compilando Frontend de producción (Vite) ==="
cd "${APP_DIR}/frontend"
npm ci
npm run build

echo "=== 3. Reiniciando servicio Backend en PM2 (con lectura de versión desde package.json) ==="
cd "${APP_DIR}/backend"
pm2 delete pie-cmds-api 2>/dev/null || true
pm2 start src/server.ts --name "pie-cmds-api" --cwd "${APP_DIR}/backend" --interpreter "${APP_DIR}/backend/node_modules/.bin/tsx"
pm2 save

echo "=== 4. Verificando salud del servicio ==="
sleep 3
curl -fsS http://127.0.0.1:4100/api/health
echo ""
pm2 list
echo "=== Despliegue completado. Verificar Nginx (deploy-produccion/nginx-pie-cmds.conf) ==="
