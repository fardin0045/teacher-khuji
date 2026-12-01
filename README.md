# Teacher Khuji (টিচার খুঁজি)

A bilingual, mobile-first tutor discovery platform for Tangail, Bangladesh.

> **Brand status:** Teacher Khuji is a provisional working name. Complete business-name, trademark, domain and social-handle checks before public launch.

## Current milestone

This repository contains the initial Next.js foundation and the first homepage implementation:

- Bangla (`/bn`) is the default locale.
- English (`/en`) is available from the language switcher.
- All homepage copy is stored in `messages/bn.json` and `messages/en.json`.
- Responsive navigation, homepage sections, subject cards and tutor-search form are implemented.
- Login and registration routes are honest placeholders until authentication is built.
- The tutor-search form currently validates the interaction and shows a translated “coming soon” message. It does not claim to search a live tutor database.
- The homepage hero photo is an illustrative generated asset and must be replaced with consented or properly licensed photography before public launch.
- No sample tutor profiles, ratings or marketplace statistics are presented as real data.

## Requirements

- Node.js 20.9 or later (Node.js 22 LTS recommended)
- npm 10 or later

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The locale middleware redirects the root route to Bangla (`/bn`). You can switch to English using the language control.

## Useful commands

```bash
npm run dev        # Start local development
npm run typecheck  # Run TypeScript checks
npm run build      # Create a production build
npm run start      # Serve the production build
```

## Project structure

```text
teacher-khuji/
├── app/
│   ├── [locale]/
│   │   ├── login/
│   │   ├── register/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── globals.css
├── components/
│   ├── brand-logo.tsx
│   ├── home-page.tsx
│   ├── site-header.tsx
│   └── tutor-search.tsx
├── docs/
│   └── architecture.md
├── i18n/
│   ├── navigation.ts
│   ├── request.ts
│   └── routing.ts
├── messages/
│   ├── bn.json
│   └── en.json
├── public/
│   ├── brand/
│   └── images/
└── middleware.ts
```

## Localization rules

1. Do not hardcode user-facing text in React components.
2. Add every visible label, button, validation message, notification and accessibility label to both locale files.
3. Preserve user-entered form data when switching language.
4. Use Noto Sans Bengali for Bangla and Inter for English.
5. Check Bengali conjuncts, line-height and text wrapping at mobile widths.

## Design system

- Deep green: `#073F36`
- Teal: `#078577`
- Warm gold: `#F5B928`
- Warm off-white: `#F8F8F3`
- Bangla typeface: Noto Sans Bengali
- English typeface: Inter

## Current scope and next milestones

1. Refine and approve homepage at desktop, tablet and mobile widths.
2. Build guardian journeys: post tuition, tutor discovery, profile review and trial booking.
3. Build tutor onboarding, profile, credential verification and application flows.
4. Build admin operations and verification queue.
5. Add backend APIs, authentication, PostgreSQL schema, audit logs and payment integrations.

See `docs/architecture.md` for the proposed system boundaries and security principles.
