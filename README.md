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

See **[`DEPLOY.md`](DEPLOY.md)** for the full walkthrough, including the GitHub
authentication issue that currently blocks `git push`.

Short version: push to `main`, import the repo at <https://vercel.com/new>, accept the
auto-detected Next.js settings, deploy, then add the custom domain in
**Settings → Domains**.

## Contact details and links

All live values are in [`lib/site.ts`](lib/site.ts):

| Field | Value |
| --- | --- |
| Email | `support.docdoor@gmail.com` |
| WhatsApp | `+91 80118 61495` (`wa.me/918011861495`) |
| DocDoor on Play Store | `com.app.docdoor` |
| Focus on Play Store | `{{FOCUS_PLAYSTORE_URL}}` — still a placeholder |

There is **no phone number** on the site. WhatsApp is the primary contact channel, with
email as the alternative.

## Remaining placeholders

Only one is left in the marketing copy:

| Placeholder | Where | What to put |
| --- | --- | --- |
| `{{FOCUS_PLAYSTORE_URL}}` | `lib/site.ts` | Play Store listing URL for Focus |
| `{{LAST_UPDATED_DATE}}` | `app/terms/page.tsx` | Date the Terms page was last reviewed |

```bash
# list every remaining placeholder
grep -rn "{{" --include="*.ts" --include="*.tsx" .
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page — hero, problem/solution, DocDoor tabs, timeline, highlights, Focus, services, why-us, contact |
| `/privacy` | DocDoor privacy policy (transcribed from the published policy) |
| `/privacy/focus` | Focus privacy policy (transcribed from the published policy) |
| `/delete-account` | DocDoor account deletion guide |
| `/terms` | Terms of Use |
| `/opengraph-image` | Generated 1200×630 social card |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Structure

```
app/
  layout.tsx          # fonts, metadata, theme provider, JSON-LD
  page.tsx            # the landing page (section order)
  globals.css         # brand tokens, dark mode, reveal + marquee animations
  opengraph-image.tsx # generated social card
  icon.svg            # favicon
  sitemap.ts, robots.ts
  privacy/page.tsx        # DocDoor privacy policy
  privacy/focus/page.tsx  # Focus privacy policy
  delete-account/page.tsx # account deletion guide
  terms/page.tsx          # Terms of Use
components/
  ui/                 # shadcn/ui primitives (button, card, tabs, input, select, …)
  sections/           # one file per page section
  legal-page.tsx      # shared shell for all legal pages
  site-header.tsx, site-footer.tsx, theme-toggle.tsx, reveal.tsx, phone-mockup.tsx
lib/
  site.ts             # all copy-level config, contact details, legal links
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
- **Legal pages** are transcribed from the policies you published on GitHub. If you change the
  source policies, update the corresponding page here too — otherwise the two will drift.
- **Dark mode** follows the system preference by default and can be toggled in the header.
- **Accessibility**: skip link, visible focus rings, labelled form fields, `aria-live` status
  messages, alt text on every illustration, and `prefers-reduced-motion` support.
- **Performance**: no animation libraries, no icon font, one variable font, CSS-only phone
  mockups (no image payload), and scroll reveals that disconnect after firing once.
- `legacy/` holds the previous static site (`index.html`, `CNAME`, `ic_launcher.png`). It is
  not used by Next.js and can be deleted once the new site is live.
