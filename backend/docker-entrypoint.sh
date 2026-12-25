#!/bin/sh
set -e

# Render ke dynamic PORT par Apache configure karein
PORT=${PORT:-80}
sed -i "s/Listen 80/Listen ${PORT}/" /etc/apache2/ports.conf
sed -i "s/:80/:${PORT}/" /etc/apache2/sites-available/000-default.conf

# Cache aur migration run karein
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan migrate --force || true

exec apache2-foreground