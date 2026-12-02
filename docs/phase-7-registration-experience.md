# Phase 7 — Registration experience redesign

## Scope

This update refines the account-type selection page, Guardian registration page, and Tutor registration wizard. It preserves the existing Next.js 15, TypeScript, Tailwind CSS, and next-intl architecture.

## Account type selection

- Uses two large, responsive account cards for Guardians and Tutors.
- Each card explains the main tasks available to that role.
- The complete card is an accessible link with a visible primary action.
- Removes the duplicate brand logo inside the page because the shared site header already contains it.

## Guardian registration

- Uses a two-column desktop layout that stacks on small screens.
- Keeps the form in a clear, focused card.
- Shows a short explanation of the guardian workflow and privacy expectations.
- Preview screen clearly states that account creation is not connected yet.

## Tutor registration

- Uses a consistent page header and a four-stage progress indicator: personal, academic, teaching, review.
- Adds profile photo selection from a device and a camera capture option on supported mobile devices.
- Accepts JPG, PNG, and WebP images up to 5 MB.
- Generates a 512 × 512 WebP preview in the browser and offers zoom and horizontal/vertical crop controls.
- Requires a profile photo before the tutor profile review step.
- Stores the draft, including the compressed photo preview, in sessionStorage for the current browser tab only.
- Shows the photo and grouped information on the review screen.
- Does not upload the photo, create an account, or submit personal information to a server.

## Privacy and production notes

The photo handling in this update is client-side preview functionality only. Before public launch, replace browser session storage with authenticated server-side draft persistence and secure media upload. Validate file contents and dimensions on the server, strip metadata where appropriate, scan uploads, and use private object storage with controlled public profile image delivery. Identity documents must use a separate private storage path and must never be exposed through public tutor profile APIs.

## Responsive behaviour

- Account selection: one column on narrow screens and two columns on desktop.
- Guardian registration: explanatory panel and form stack on mobile, side by side on desktop.
- Tutor registration: form fields stack on mobile and use two columns where space allows.
- Photo controls wrap and remain touch-friendly on small screens.
