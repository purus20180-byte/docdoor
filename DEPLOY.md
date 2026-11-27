# Deploying DocDoor / Divya Tech Solutions to Vercel

The site is a standard Next.js app. Vercel needs **no environment variables** and **no
build configuration** — `vercel.json` already sets the framework and build command.

---

## Step 0 — Push the code (currently blocked)

The local repo is ready and committed, but the push was rejected:

```
remote: Permission to purus20180-byte/docdoor.git denied to purus63.
fatal: ... The requested URL returned error: 403
```

Your Mac's keychain has GitHub credentials for **`purus63`**, but the repo belongs to
**`purus20180-byte`**. Pick one of these fixes.

### Option A — sign in as the repo owner (recommended)

```bash
# clear the stale credential for github.com
printf "protocol=https\nhost=github.com\n\n" | git credential-osxkeychain erase

# push again — Git will prompt for username + a Personal Access Token
git push origin main
git push origin dev1
```

When prompted:
- **Username:** `purus20180-byte`
- **Password:** a Personal Access Token (not your account password) from
  <https://github.com/settings/tokens> → *Generate new token (classic)* → tick **`repo`**.

### Option B — use SSH instead of HTTPS

```bash
git remote set-url origin git@github.com:purus20180-byte/docdoor.git
ssh -T git@github.com          # confirm the key is accepted
git push origin main
git push origin dev1
```

If `ssh -T` says "Permission denied", add your public key
(`~/.ssh/id_ed25519.pub`) at <https://github.com/settings/keys>.

### Option C — add `purus63` as a collaborator

In GitHub: **repo → Settings → Collaborators → Add people → `purus63`** with *Write*
access. Then `git push origin main` works with the existing keychain entry.

### Verify the push landed

```bash
git fetch origin
git rev-parse --short origin/main   # should print a70977e (or newer)
```

> **Why this matters:** Vercel's production branch is `main`. Until this push succeeds,
> `main` on GitHub still contains only the old static `index.html` — the Next.js app
> exists only on your machine.

---

## Step 1 — Import the project in Vercel

1. Go to <https://vercel.com/new>.
2. Sign in with the **GitHub account that owns the repo** (`purus20180-byte`).
3. If the repo isn't listed, click **Adjust GitHub App Permissions** and grant access to
   `docdoor`.
4. Click **Import** next to `docdoor`.

## Step 2 — Confirm the build settings

Vercel auto-detects everything. It should show:

| Setting | Value |
| --- | --- |
| Framework Preset | **Next.js** |
| Root Directory | `./` |
| Build Command | `next build` (default) |
| Output Directory | `.next` (default) |
| Install Command | `npm install` (default) |
| Node.js Version | 20.x or 22.x |
| Environment Variables | *none* |

Leave them as-is and click **Deploy**. The first build takes about a minute.

## Step 3 — Check the deployment

You'll get a URL like `docdoor-xxxx.vercel.app`. Verify:

- `/` — the landing page renders with the green gradient hero
- `/privacy` and `/terms` — legal pages load
- `/opengraph-image` — returns a 1200×630 PNG
- `/sitemap.xml` and `/robots.txt` — return XML / text
- Toggle the sun/moon button in the header — dark mode works
- Resize to phone width — the hamburger menu appears

## Step 4 — Add the custom domain

1. In the Vercel project: **Settings → Domains → Add**.
2. Enter `divyatechsolutions.in`, then add `www.divyatechsolutions.in` too.
3. Vercel shows the DNS records to create at your registrar:

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

4. Wait for DNS to propagate (usually minutes, up to 24 hours). Vercel issues the SSL
   certificate automatically.

> **Important:** the old `CNAME` file (now in `legacy/`) was for GitHub Pages. It is not
> used by Vercel — delete it if you like. Domain mapping on Vercel happens in the
> dashboard, not through a file in the repo.

## Step 5 — Fill in the placeholders

The site ships with placeholders so nothing is invented. Edit
[`lib/site.ts`](lib/site.ts) and replace:

```ts
email: "{{EMAIL}}",
phone: "{{PHONE}}",
whatsapp: "{{WHATSAPP_NUMBER}}",        // digits only, e.g. "919876543210"
docdoorPlayStoreUrl: "{{DOCDOOR_PLAYSTORE_URL}}",
focusPlayStoreUrl: "{{FOCUS_PLAYSTORE_URL}}",
```

Also replace `{{LAST_UPDATED_DATE}}` in
[`app/privacy/page.tsx`](app/privacy/page.tsx) and [`app/terms/page.tsx`](app/terms/page.tsx).

Then commit and push — Vercel redeploys automatically:

```bash
git add -A
git commit -m "Fill in contact details and Play Store links"
git push origin main
```

Confirm nothing is left:

```bash
grep -rn "{{" --include="*.ts" --include="*.tsx" .
```

---

## Ongoing workflow

| Action | Result |
| --- | --- |
| Push to `main` | Production deploy to `divyatechsolutions.in` |
| Push to any other branch | Preview deploy with its own URL |
| Open a pull request | Vercel comments a preview link on the PR |

## Troubleshooting

**Build fails with "No Next.js version detected"**
The push didn't land. Check `git rev-parse --short origin/main` — it must not be `9df6abb`.

**Build fails with a TypeScript error**
Run `npx next build` locally first; it runs the same type check Vercel does.

**404 on every page**
The project was imported with the wrong Root Directory. Set it to `./` in
**Settings → General**.

**Old static page still showing**
That's the pre-Next.js `index.html` on `main`. It's removed in commit `a70977e`; redeploy
after the push succeeds.

**Domain shows "Invalid Configuration"**
DNS hasn't propagated yet, or the `A`/`CNAME` records point somewhere else. Remove any
old GitHub Pages records first.

## Optional — deploy from the CLI instead of Git

```bash
npm i -g vercel
vercel login
vercel          # preview deployment
vercel --prod   # production deployment
```

This bypasses GitHub entirely, so it works even while the push is blocked. The Git
integration is still worth fixing so future commits deploy automatically.
