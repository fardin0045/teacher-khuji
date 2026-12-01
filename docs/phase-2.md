# Teacher Khuji — Phase 2 Frontend Update

## Included

- The homepage search form now submits selected subject, class level and area as URL query parameters.
- Subject cards open the tutor search route with the selected subject pre-filtered.
- The tutor search route validates query values against known options before displaying them.
- Search results intentionally show an honest empty state because tutor profiles are not connected to a database yet.
- Switching between Bangla and English preserves search query parameters.
- Bangla heading spacing and several small text controls have been adjusted for readability.

## Routes

- `/bn` and `/en`: bilingual homepage.
- `/bn/tutors` and `/en/tutors`: tutor search results and selected filters.
- `/bn/login`, `/en/login`, `/bn/register`, `/en/register`: existing account placeholders.

## Current limitations

- No tutor records are stored or fetched yet.
- Search filters are passed and displayed, but do not query a backend.
- Registration and login are still informational placeholders.
- Backend, PostgreSQL and authentication are not part of this update.

Do not add sample tutor ratings, verification badges or marketplace counts as real data. The results page must remain an honest empty state until actual tutor records have been reviewed and published.
