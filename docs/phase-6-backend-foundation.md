# Phase 6 — Backend and database foundation

## What this phase adds

- A separate Express 5 + TypeScript API in `server/`.
- Prisma ORM and a PostgreSQL schema.
- Core relational models for users, Guardian/Tutor profiles, institutions, academic credentials, subjects, Tangail service areas, verification documents, tuition requests, applications, trial bookings, notifications and audit logs.
- Read-only bilingual catalogue endpoints for subjects, areas and institutions.
- Health and database-readiness endpoints.
- Helmet security headers, explicit CORS allowlist, JSON body limits, API rate limiting and structured request logging.
- Seed data for the initial Tangail subjects, localities and institutions.

## Important boundaries

This phase does **not** implement login, OTP, password reset, session management, role-protected writes, real document upload, payment processing or admin actions. The API exposes only health/readiness and read-only catalogue routes. Do not treat the existing Admin frontend preview as secured. No real identity documents should be uploaded until private object storage, signed access, access logging and retention controls are implemented.

The API can start without a configured database so that `/api/v1/health` remains available. `/api/v1/ready` returns `503` until a valid database connection is configured. Catalogue endpoints require the database and seed data.

## Local setup on Windows PowerShell

From the repository root:

1. Copy `server/.env.example` to `server/.env`.
2. Put the PostgreSQL connection string in `server/.env` as `DATABASE_URL`. A managed PostgreSQL provider can be used; a local PostgreSQL installation is not required when using a hosted database.
3. Install API dependencies:

   ```powershell
   npm run api:install
   ```

4. Generate the Prisma client:

   ```powershell
   npm run db:generate
   ```

5. Create and apply the first development migration:

   ```powershell
   npm run db:migrate
   ```

   Give the migration a clear name when Prisma prompts, for example `init_teacher_khuji`.

6. Seed the initial catalogues:

   ```powershell
   npm run db:seed
   ```

7. Start the API in a separate terminal:

   ```powershell
   npm run api:dev
   ```

The API listens on `http://localhost:4000` by default.

## Available API endpoints

- `GET /api/v1/health` — process health; does not require PostgreSQL.
- `GET /api/v1/ready` — checks database connectivity.
- `GET /api/v1/catalog/subjects?locale=bn` — active subjects in Bangla; use `locale=en` for English.
- `GET /api/v1/catalog/areas?locale=bn` — active Tangail areas.
- `GET /api/v1/catalog/institutions?locale=bn` — active institution options.

## Useful commands

Run from the repository root:

```powershell
npm run api:typecheck
npm run api:build
npm run api:audit
npm run db:studio
npm run db:deploy
```

Use `db:migrate` for local development migrations. Use `db:deploy` to apply committed migrations in a deployment environment; do not run `migrate dev` in production.

## Database and privacy decisions

- Phone numbers are unique account identifiers; email is optional and unique when supplied.
- `VerificationDocument.storageKey` is a private storage reference, not a public URL. The application must not return it from public API responses.
- `TuitionRequest.privateLocationNotes` is private guardian information and must never appear in public tutor search results.
- Tutor contact details remain private until a future authorised booking/placement workflow permits disclosure.
- Admin and verification actions must write audit events in a later authenticated implementation.
- Payment and refund models are intentionally deferred until the payment provider and legal/operational fee flow are finalised. Do not describe checkout as escrow without a supported legal and provider arrangement.
- The seeded localities and institutions are discovery catalogue entries, not endorsements or verification claims.

## Frontend integration status

The Next.js frontend is not yet connected to these endpoints. `NEXT_PUBLIC_API_BASE_URL` is documented in the root `.env.example` for the upcoming integration milestone. No frontend page should claim that a profile, tuition post, document or payment has been submitted until authenticated write endpoints are implemented.
