FROM composer:2 AS vendor
WORKDIR /app
COPY composer.json ./
RUN composer install --no-interaction --prefer-dist --optimize-autoloader

FROM php:8.4-cli-alpine
WORKDIR /var/www/html
RUN docker-php-ext-install pdo_mysql
COPY --from=vendor /app/vendor ./vendor
COPY . .

EXPOSE 8000
CMD ["php", "-S", "0.0.0.0:8000", "server.php"]
