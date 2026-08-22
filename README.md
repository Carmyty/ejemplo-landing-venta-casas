# Aurea Residencial

Premium architectural presentation website for a residential real estate studio. This is a visual and functional demo/prototype — all properties, photography and contact details are placeholders, structured so they can be replaced from the data layer.

The site is not a marketplace. It is a digital brochure: featured residences, large imagery, specifications, galleries, and a direct conversation with the studio.

## Stack

- React + Vite + TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis (smooth scrolling)
- React Router
- React Hook Form + Zod
- Lucide React
- Framer Motion (lightbox only)

## Local development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:43210`.

```bash
npm run build
npm run preview
```

## Replacing demo content

- Brand, contact and WhatsApp number: `src/data/site.ts`
- Properties, copy and **all image URLs**: `src/data/properties/`
- Routes are driven by each property `slug`

Later, connect the contact form in `src/components/contact/ContactForm.tsx` to Resend, Formspree, Supabase or a custom API. Submission is currently simulated.

## Structure

```
src/
  components/     layout, UI, property, animations, contact
  pages/          Home, Properties, PropertyDetail, About, Contact
  data/           site config and property records
  hooks/          Lenis, GSAP, media, SEO
  lib/            animation helpers, WhatsApp, SEO
  types/          property interfaces
  styles/         design tokens and global CSS
```
