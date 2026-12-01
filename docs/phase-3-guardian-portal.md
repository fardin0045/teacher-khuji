# Teacher Khuji — Phase 3: Guardian portal UI

## Included in this update

- Responsive guardian workspace with desktop sidebar and horizontally scrollable mobile navigation.
- Guardian dashboard with clear next actions, safety guidance and honest empty states.
- Three-step tuition requirement form for learning needs, area/schedule and budget/contact.
- Bangla and English translations for all new guardian-facing interface text.
- Tuition draft is retained in `sessionStorage` while switching locale in the same browser tab.
- Guardian tuition posts, tutor applications, trial bookings and profile routes with honest empty states.
- Account-type selection and a guardian registration UI preview.
- Header navigation and homepage calls to action now open the tuition form.
- Improved header breakpoint behaviour and tablet search layout.

## Routes

- `/bn/guardian` and `/en/guardian` — guardian dashboard.
- `/bn/guardian/tuition/new` and `/en/guardian/tuition/new` — guided tuition requirement form.
- `/bn/guardian/tuition` and `/en/guardian/tuition` — tuition posts.
- `/bn/guardian/applications` and `/en/guardian/applications` — tutor applications.
- `/bn/guardian/bookings` and `/en/guardian/bookings` — trial classes and bookings.
- `/bn/guardian/profile` and `/en/guardian/profile` — guardian profile.
- `/bn/guardian/register` and `/en/guardian/register` — guardian registration UI preview.
- `/bn/register` and `/en/register` — account type selection.
- `/bn/tutor/register` and `/en/tutor/register` — tutor registration placeholder.

## Important current limitations

- No backend, authentication, OTP, database or payment processing is connected yet.
- The guardian registration form is a UI preview and does not create an account.
- The tuition form validates input in the browser and displays a preview completion state; it does not submit or save a tuition request to a server.
- A tuition form draft is stored only in the current browser tab's `sessionStorage` to preserve it during a locale switch. It is not uploaded.
- Dashboard counts and records are intentionally not fabricated. Empty states remain until real database data is available.
- Tutor application and booking lists remain empty until matching and booking APIs are implemented.

## Apply

Extract the update ZIP into the existing project folder and allow the included source files to be overwritten. Do not replace `package.json`, `package-lock.json`, `.env*`, `node_modules` or `.next`.

No new dependencies are required.

## Local verification

Run:

```powershell
npm run typecheck
npm run build
npm audit
```

Then start the app:

```powershell
npm run dev
```

Test both `/bn` and `/en` versions of the routes above at desktop, tablet and 390px mobile widths.
