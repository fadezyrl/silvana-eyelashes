# Silvana Eyelashes

Website for Silvana Eyelashes: lash and brow artistry, gallery, aftercare, and training.

## Stack

- Next.js (App Router)
- React
- TypeScript
- GSAP

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Site details

Confirmed contact details and photos live in `lib/site.ts`:

- `whatsapp` — digits only, used for the WhatsApp booking link
- `location` and `hours` — shown in the booking section
- `photos` — map of slot names (`portrait`, `work1`, …) to files in `public/assets`

The hero section displays only `public/assets/video/hero.mp4`, full width.

Leave a contact field empty to keep the placeholder copy. Image files in `public/assets` use short descriptive names.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
