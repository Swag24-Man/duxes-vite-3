# Duxes Academy — Vite + React + TypeScript

Same UI/design as the original single-page HTML site, reorganized into a
Vite + React + TypeScript project with React Router pages and typed data
files, ready to host and later wire up to a payment gateway.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Structure

- `src/components` — Navbar, Footer, Hero, BannerCarousel, SkillsMarquee,
  CoursesSection, CourseCard, ScrollReveal.
- `src/pages` — Home, Courses, Projects, AiTools, Alumni, Checkout.
- `src/data` — `courses.ts`, `banners.ts`, `projects.ts` (typed content,
  no hardcoded markup).
- `src/types` — `Course` and `Banner` interfaces.
- `src/styles/globals.css` — the original site's CSS, unchanged, moved out
  of inline `<style>` tags.
- `public/images` — banner images, extracted from the original inline
  base64 data URIs.

## Payment integration (not wired up yet)

`src/pages/Checkout.tsx` is a placeholder route at `/checkout/:courseId`
with TODO comments marking exactly where to plug in Razorpay/Stripe:

1. `POST /api/create-order` — create an order/session for the course.
2. Open the gateway's checkout widget with that order id.
3. `POST /api/verify-payment` — verify the signature returned by the
   gateway and unlock enrollment.

The "Register" button on every course card already routes to
`/checkout/:courseId`, so wiring in a real gateway only touches
`Checkout.tsx`.
