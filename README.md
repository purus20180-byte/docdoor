# Divya Tech Solutions — Marketing Website

Single-page marketing site for **Divya Tech Solutions** (divyatechsolutions.in), built with
Next.js (App Router), Tailwind CSS v4 and shadcn/ui-style components. Deploys to Vercel with
zero configuration.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project** and import the repo.
3. Framework preset is detected as **Next.js**. No environment variables are required.
4. Add the custom domain `divyatechsolutions.in` under **Settings → Domains**.

`vercel.json` already sets the framework, build command and a few security headers.

## Fill in the placeholders

Every value you need to replace is wrapped in double curly braces. Search the project for
`{{` to find them all. They live in one place — [`lib/site.ts`](lib/site.ts) — except the
legal pages.

| Placeholder | Where | What to put |
| --- | --- | --- |
| `{{DOCDOOR_PLAYSTORE_URL}}` | `lib/site.ts` | Play Store listing URL for DocDoor |
| `{{FOCUS_PLAYSTORE_URL}}` | `lib/site.ts` | Play Store listing URL for Focus |
| `{{WHATSAPP_NUMBER}}` | `lib/site.ts` | WhatsApp number, digits only with country code (e.g. `919876543210`) |
| `{{EMAIL}}` | `lib/site.ts` | Contact email address |
| `{{PHONE}}` | `lib/site.ts` | Contact phone number |
| `{{LAST_UPDATED_DATE}}` | `app/privacy/page.tsx`, `app/terms/page.tsx` | Date the legal pages were last reviewed |

```bash
# list every remaining placeholder
grep -rn "{{" --include="*.ts" --include="*.tsx" .
```

## Structure

```
app/
  layout.tsx          # fonts, metadata, theme provider, JSON-LD
  page.tsx            # the landing page (section order)
  globals.css         # brand tokens, dark mode, reveal + marquee animations
  opengraph-image.tsx # generated 1200×630 social card
  icon.svg            # favicon
  sitemap.ts, robots.ts
  privacy/page.tsx    # Privacy Policy
  terms/page.tsx      # Terms of Use
components/
  ui/                 # shadcn/ui primitives (button, card, tabs, input, select, …)
  sections/           # one file per page section
  site-header.tsx, site-footer.tsx, theme-toggle.tsx, reveal.tsx, phone-mockup.tsx
lib/
  site.ts             # all copy-level config + placeholders
  utils.ts            # cn() helper
```

## Notes

- **No invented social proof.** There are no testimonials, ratings, download counts or client
  names anywhere on the site. If you add a testimonials section, keep the copy clearly marked
  as a placeholder until you have real, permissioned quotes.
- **Contact form** has no backend. It composes a `mailto:` link so enquiries are never silently
  lost. To use a real endpoint, replace the `handleSubmit` body in
  [`components/sections/contact.tsx`](components/sections/contact.tsx) with a `fetch()` to your
  API route, Formspree, or similar.
- **Dark mode** follows the system preference by default and can be toggled in the header.
- **Accessibility**: skip link, visible focus rings, labelled form fields, `aria-live` status
  messages, alt text on every illustration, and `prefers-reduced-motion` support.
- **Performance**: no animation libraries, no icon font, one variable font, CSS-only phone
  mockups (no image payload), and scroll reveals that disconnect after firing once.
- `index.html` and `CNAME` are leftovers from the previous static site. They are not used by
  Next.js and can be deleted once the new site is live.
