#!/usr/bin/env bash
# One-command setup + start for MEHA (Django + Next.js + SQLite).
# Usage: ./deploy.sh        (run from the project root, on your server)
# Optional env: DJANGO_SECRET_KEY, DJANGO_ALLOWED_HOSTS, DJANGO_CSRF_TRUSTED_ORIGINS
set -euo pipefail
cd "$(dirname "$0")"
ROOT=$PWD
mkdir -p run

# Stable secret key (generated once, kept in run/secret.key)
if [ -z "${DJANGO_SECRET_KEY:-}" ]; then
  [ -f run/secret.key ] || python3 -c 'import secrets;print(secrets.token_urlsafe(64))' > run/secret.key
  export DJANGO_SECRET_KEY=$(cat run/secret.key)
fi

echo "==> Backend"
cd "$ROOT/backend"
[ -d venv ] || python3 -m venv venv
./venv/bin/pip install -q -r requirements.txt
./venv/bin/python manage.py migrate --noinput
./venv/bin/python manage.py collectstatic --noinput >/dev/null

echo "==> Frontend"
cd "$ROOT/frontend"
npm install --no-audit --no-fund
npm run build

echo "==> Restarting services"
for f in backend frontend; do
  [ -f "$ROOT/run/$f.pid" ] && kill "$(cat "$ROOT/run/$f.pid")" 2>/dev/null || true
done
sleep 1
cd "$ROOT/backend"
nohup ./venv/bin/gunicorn config.wsgi -b 127.0.0.1:8000 --workers 2 > "$ROOT/run/backend.log" 2>&1 &
echo $! > "$ROOT/run/backend.pid"
cd "$ROOT/frontend"
nohup npm start > "$ROOT/run/frontend.log" 2>&1 &
echo $! > "$ROOT/run/frontend.pid"
echo "Done. Site: http://<server-ip>:3000  |  Admin: /admin/"
echo "Create admin user once: cd backend && ./venv/bin/python manage.py createsuperuser"
