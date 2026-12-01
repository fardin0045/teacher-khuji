# Teacher Khuji — System Architecture

## Product principles

- Bangla-first, fully bilingual product (`bn` and `en`).
- Mobile-first, accessible workflows for parents, tutors and administrators of different ages and technical confidence.
- No invented tutor profiles, ratings, verification claims or marketplace statistics.
- Keep the first release modular and understandable; avoid premature microservices.
- Treat identity documents and child-related information as sensitive data.

## Frontend (current)

- Next.js App Router with TypeScript.
- Tailwind CSS for the design system.
- `next-intl` for locale routing and message catalogues.
- Lucide icons for consistent iconography.
- Noto Sans Bengali and Inter font packages are self-hosted through Fontsource.

### Frontend module boundaries

- `components/layout`: site header, footer, navigation and shared shells.
- `components/home`: homepage sections and search UI.
- `features/guardian`: future guardian workflows.
- `features/tutor`: future tutor onboarding and portfolio workflows.
- `features/admin`: future admin operations.
- `i18n` and `messages`: locale routing and all user-facing copy.
- `lib`: shared utilities, API client and validation helpers.

The first milestone keeps the homepage components small and reusable. As the product grows, move role-specific flows into `features/` without turning the homepage into a monolithic component.

## Backend (planned)

A separate Node.js + Express API will own business rules and data access. The frontend must never connect directly to PostgreSQL or privileged storage.

Suggested modules:

- Auth and sessions
- Users and role permissions
- Tutor profiles and academic credentials
- Subjects, classes and Tangail service areas
- Verification workflow
- Tuition requests and applications
- Trial bookings and placements
- Reviews and complaints
- Payments and refunds
- Notifications and audit events

Use Zod schemas at API boundaries. Enforce authorization on the server for every role-sensitive operation; hiding a button in the frontend is not access control.

## Data layer (planned)

PostgreSQL is recommended for relational data and transactional workflows. Prisma can be introduced with the API implementation. Initial entities are expected to include:

- User, GuardianProfile, TutorProfile
- Institution, Subject, Area, TutorSubject
- VerificationDocument, VerificationReview
- TuitionRequest, Application, TrialBooking, Placement
- Review, Complaint, Payment, Refund
- Notification, AuditLog

Do not store raw NID or student-ID files in a public media bucket. Use private object storage, narrowly scoped signed URLs, strict admin permissions, access logs, retention limits and deletion workflows. Store only the minimum data required for verification.

## Security and trust requirements

- Prefer secure, short-lived sessions and server-side role checks.
- Use OTP rate limits, abuse controls and secure session rotation.
- Keep contact details private until the approved workflow permits disclosure.
- Keep guardian-controlled communication for minors.
- Do not treat an NID check as a criminal background check.
- Record who accessed or changed verification and complaint records.
- Use payment-provider-approved flows; do not describe ordinary checkout as escrow.

## Deployment

- Frontend: Vercel or another Node-compatible Next.js host.
- API: separate Node.js host with health checks and structured logs.
- Database: managed PostgreSQL with backups and restricted network access.
- Secrets: host environment variables only; never commit `.env` files.

The current repository is the frontend foundation. Backend, database and payment integrations are not implemented in this milestone.
