# Madrassa+

Dockerized starter for a Madrassa+ login page using React, Angular, and Laravel.

## Run

```bash
docker compose up --build
```

- React login page: http://localhost:5173
- Angular service: http://localhost:4200
- Laravel API: http://localhost:8000/api/health

The screenshot-style login screen is implemented in `frontend-react`.

## MySQL Database

Database name: `madrassa_plus`

Docker credentials:

- Host from Laravel container: `mysql-db`
- Host from your computer: `127.0.0.1`
- Port: `3306`
- Database: `madrassa_plus`
- User: `madrassa_user`
- Password: `madrassa_password`
- Root password: `root`

If you use phpMyAdmin/XAMPP/WAMP, import this file:

`backend-laravel/database/mysql_seed.sql`

## Demo Users

Each user uses the same demo password: `password123`.

- `eleve@madrassa.test`
- `formateur@madrassa.test`
- `comptable@madrassa.test`
- `directeur@madrassa.test`
- `admin@madrassa.test`
