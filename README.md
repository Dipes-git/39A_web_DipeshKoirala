# 39A_web_DipeshKoirala

Express.js student REST API project.

## Run

```bash
cd Backend
npm install
npm start
```

Keep your existing `Backend/.env`; only copy `.env.example` to `.env` if you do not already have a local environment file. Set the PostgreSQL credentials and a random `JWT_SECRET` of at least 32 bytes. PostgreSQL must be installed and running; the server creates the configured database and users table on startup. The server runs at `http://localhost:8000` by default; set `PORT` to change it.

## API

- `GET /api/health`
- `GET /api/about`
- `GET /api/students`
- `GET /api/students/:id`
- `GET /api/students?course=Computing`
- `POST /api/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`
- `POST /api/auth/register` — JSON body: `{ "name", "email", "password" }`
- `POST /api/auth/login` — JSON body: `{ "email", "password" }`; sets an HTTP-only auth cookie
- `GET /api/auth/me` — returns the signed-in user
- `POST /api/auth/logout` — clears the auth cookie

Student records are currently held in memory and reset when the server restarts. User accounts are stored in PostgreSQL; passwords are stored as bcrypt hashes.

Run the backend tests with `npm test` from the `Backend` directory.
