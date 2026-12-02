# Teacher Khuji API

Express + TypeScript API and Prisma/PostgreSQL data layer for the Teacher Khuji marketplace.

## Setup

From the repository root:

```powershell
Copy-Item server/.env.example server/.env
npm run api:install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run api:dev
```

Configure `DATABASE_URL` in `server/.env` before running migrations or seeds. The API defaults to port `4000` and allows the frontend origin `http://localhost:3000`.

## Endpoints

- `GET /api/v1/health`
- `GET /api/v1/ready`
- `GET /api/v1/catalog/subjects?locale=bn|en`
- `GET /api/v1/catalog/areas?locale=bn|en`
- `GET /api/v1/catalog/institutions?locale=bn|en`

Only health and read-only catalogue endpoints exist in this phase. Authentication and write endpoints are deliberately deferred until the security/session design is implemented.
