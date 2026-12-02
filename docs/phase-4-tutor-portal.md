# Teacher Khuji — Update v0.4: Tutor portal and mobile navigation

## Built from the supplied v0.3 project

This update continues the uploaded `teacher-khuji-main.zip` source. It preserves the existing Next.js 15, TypeScript, Tailwind CSS, next-intl and PostCSS override setup. No package installation or dependency changes are required.

## Main changes

### 1. Mobile navigation drawer

- Replaced the full-width dropdown menu with a right-side slide-in drawer.
- Drawer width is 70% of the viewport, capped at 420px.
- Includes a dimmed backdrop, close button, body scroll lock, Escape-to-close and keyboard focus handling.
- Added the same right-side drawer pattern for Guardian and Tutor workspace navigation.
- Desktop navigation and desktop workspace sidebars remain unchanged.

### 2. Tutor workspace

- Tutor dashboard.
- Tuition opportunities.
- My applications.
- Teaching schedule.
- Teaching profile.
- Verification information.
- Reusable responsive TutorShell and empty-state component.

### 3. Tutor registration preview

Three-step onboarding form:
1. Personal details.
2. Academic background.
3. Teaching preferences, subjects, learner levels, Tangail areas, availability days, preferred time, teaching mode, expected salary and optional YouTube demo link.

The form validates basic input, supports Bangla and English digits for numeric fields, and keeps its preview draft in the current browser tab's `sessionStorage` when switching languages.

**Privacy:** This is a frontend preview. It does not create an account or submit data to a server. It deliberately does not request NID or student-ID images. A private document-upload and admin-verification workflow must be implemented before collecting identity or academic documents.

### 4. Tutor search route

Added `/bn/tutors` and `/en/tutors` so the existing homepage search no longer lands on a 404 page. The page displays selected filters and an honest empty state until real, reviewed tutor records are connected.

### 5. Route compatibility

- Added `/bn/tutor` and `/en/tutor` dashboards.
- Added `/bn/tutor/register` and `/en/tutor/register`.
- The previous plural `/tutors/register` path redirects to the canonical singular tutor registration route.
- The homepage tutor-registration CTA now opens the tutor registration flow directly.

### 6. Bilingual support

Added matching Bangla and English translations for all new tutor-facing content and drawer text. Existing Guardian translations remain intact.

## Routes

| Route | Purpose |
|---|---|
| `/bn/tutor` and `/en/tutor` | Tutor dashboard |
| `/bn/tutor/register` and `/en/tutor/register` | Tutor onboarding preview |
| `/bn/tutor/opportunities` and `/en/tutor/opportunities` | Tuition opportunities |
| `/bn/tutor/applications` and `/en/tutor/applications` | Tutor applications |
| `/bn/tutor/schedule` and `/en/tutor/schedule` | Teaching schedule |
| `/bn/tutor/profile` and `/en/tutor/profile` | Teaching profile |
| `/bn/tutor/verification` and `/en/tutor/verification` | Verification information |
| `/bn/tutors` and `/en/tutors` | Public tutor search |

## Current limitations

- No backend, database, authentication, OTP or payments are connected.
- Tutor registration is a local preview only. It does not create an account or submit an application.
- The preview draft is kept in the current tab's `sessionStorage`; it is not sent to a server.
- No NID, student ID or certificate images are collected in this update.
- Tutor opportunities, applications and schedule remain empty until real backend records exist.
- No tutor names, ratings, counts or successful-placement statistics have been fabricated.

## Apply this update

Extract `Teacher-Khuji-Update-v0.4.zip` directly into the existing project root, for example `C:\projects\teacher-khuji`, and allow source files to be overwritten.

Do not replace:
- `package.json`
- `package-lock.json`
- `.env` or `.env.local`
- `node_modules`
- `.next`

No new dependencies are required.

## Local verification

Run:

```powershell
npm run typecheck
npm run build
npm audit
npm run dev
```

Test the global mobile menu and workspace menus at 390px and 768px. The mobile drawers should slide in from the right and occupy approximately 70% of the viewport (up to 420px).

Test both Bangla and English versions of all routes listed above.
