# Jeff Systems Website

Enquiry-led single-page website for **Jeff Systems** (Monday Market, Kanniyakumari, Tamil Nadu, India), built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion for React, and Lucide React.

## Prerequisites

- **Node.js**: 20.x or newer (verified on Node.js `v24.18.0`)
- **npm**: 10.x or newer

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification Commands

```bash
# Lint
npm run lint

# TypeScript check
npx tsc --noEmit

# Production build
npm run build

# Serve production build locally
npm run start
```

## Updating Business Details (Single Source of Truth)

All business contact details, location fields, domain URL, and social links live in one file:

- `src/config/business.ts`

From there, `src/lib/contact-links.ts`, `src/lib/metadata.ts`, `src/lib/structured-data.ts`, and all UI components read the values automatically.

### Phone & WhatsApp
Update `phoneDisplay`, `phoneE164`, and `whatsappE164` in `src/config/business.ts`.

### Activating Email Enquiries
By default, `email` in `src/config/business.ts` is `""`. While empty, email enquiry buttons are hidden and no fake email address is shown.

To activate pre-filled `mailto:` enquiries across the Contact section, Category cards, and Footer:
1. Open `src/config/business.ts`.
2. Set `email: "your-real-email@domain.com"`.
3. Rebuild or restart the app.

### Location, Map URL & Opening Hours
Update `location.streetAddress`, `location.postalCode`, `location.mapUrl`, `location.latitude`, `location.longitude`, and `openingHours` in `src/config/business.ts` when confirmed. JSON-LD structured data and the Contact section map link will include them automatically.

### Configuring the Production Domain
Set `websiteUrl` in `src/config/business.ts` (for example, `"https://jeffsystems.in"`) once the domain is ready. This enables:
- Canonical URL and Open Graph URL in `src/lib/metadata.ts`
- Sitemap host entries in `src/app/sitemap.ts`
- `Sitemap:` reference in `src/app/robots.ts`
- `url` in JSON-LD structured data (`src/lib/structured-data.ts`)

## Replacing the Logo and Imagery

### Brand Logo
`src/config/business.ts` points `logoPath` to `/logo/jeff-systems-logo.svg`.
- Place your logo file at `public/logo/jeff-systems-logo.svg` (or update `logoPath` in `src/config/business.ts` for `.png`/`.webp`).
- When the file is present, the header and footer render it automatically via `next/image`. When absent, a typographic fallback renders with zero broken-image requests.

### Hero & Category Images
Images live in `public/images/`:
- Hero image: `public/images/hero-workstation.jpg`
- Category images: `public/images/categories/` (`gaming.jpg`, `desktops.jpg`, `laptops.jpg`, `workstations.jpg`, `accessories.jpg`, `used-systems.jpg`)

Replace any file in place or update `imagePath` in `src/data/categories.ts`.

## Adding or Removing Categories and Services

- **Product Categories**: Edit the `productCategories` array in `src/data/categories.ts`. Each category's WhatsApp enquiry message is generated dynamically from its `title`.
- **Services & Trust Pillars**: Edit `services` and `trustPillars` in `src/data/services.ts`.

## Deployment

Build and deploy to any Node.js or Next.js-compatible host (such as Vercel):

1. Push the repository to your Git provider or connect the project directory to your hosting platform.
2. Use the standard Next.js build command (`npm run build`) and output handling.
3. No database or secret environment variables are required for this release.
