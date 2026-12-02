# Phase 5 — Admin portal frontend preview

## Included routes

- `/bn/admin` and `/en/admin` — overview
- `/bn/admin/verifications` and `/en/admin/verifications` — tutor verification queue
- `/bn/admin/users` and `/en/admin/users` — account directory
- `/bn/admin/tuition-requests` and `/en/admin/tuition-requests` — guardian request review
- `/bn/admin/payments` and `/en/admin/payments` — sample platform-fee and refund records
- `/bn/admin/complaints` and `/en/admin/complaints` — support and complaint queue
- `/bn/admin/reports` and `/en/admin/reports` — illustrative operational indicators
- `/bn/admin/settings` and `/en/admin/settings` — planned policy and platform settings

## UX and accessibility

- Responsive desktop sidebar and right-side mobile navigation drawer.
- Mobile record cards instead of forcing wide tables onto small screens.
- Search and status filters work against the local preview records.
- Record details open in a keyboard-dismissible dialog.
- Bangla and English copy is stored in `messages/bn.json` and `messages/en.json`.
- Counts are formatted using the selected locale.

## Important security boundary

This is a frontend-only design preview. The example names, identifiers, dates, counts, statuses and payment rows are illustrative and are not real platform records. Search, filtering and detail viewing operate only on static in-memory sample data.

The `/admin` routes are **not authenticated or role-protected yet**. `noindex` metadata is not access control. Do not deploy this preview publicly or place real personal documents, payment details or user data here. Before production, implement server-side authentication, admin RBAC, session validation on every admin route and API, private document storage, immutable audit logging, CSRF protections where applicable, and tests for privilege boundaries.

## Next backend requirements

- Admin and support roles with least-privilege permissions.
- Verification workflow with evidence references, reviewer identity, decision reason and timestamps.
- User status changes with reason capture and audit events.
- Tuition request moderation and safe contact-data handling.
- Payment provider reconciliation; do not describe the platform as escrow unless a legally and contractually supported escrow arrangement exists.
- Complaint case access restrictions and retention policy.
