# Elizabeth Adeyeye Portfolio

Static portfolio website for **Elizabeth Adeyeye — Website Designer for Med Spas & Beauty Clinics**.

Positioning: websites + CRM automation that turn enquiries into booked appointments. Social media marketing is shown only as a secondary add-on. Book Writing, Publishing & Amazon KDP Marketing is included as a separate secondary lane for authors.

## Files

- `index.html` — page content and SEO/meta basics
- `styles.css` — brand styling: deep teal `#0F3D3E`, warm ivory `#F7F2EA`, soft gold `#C9A227`, sage `#9DB8A6`, charcoal `#1F2933`
- `script.js` — small enhancement only (footer year)
- `vercel.json` — clean URLs and basic security/cache headers
- `.gitignore` — ignores local/Vercel/env files

No build step is required. No external images are used; mockups are CSS-based so the site works offline and deploys fast on Vercel.

## Honesty notes

- No testimonials are included yet.
- Concept projects are clearly labelled **“Concept project — not client work”** or demo system.
- No invented clients, logos, reviews, revenue, booking numbers or results are claimed.
- Calendly currently points to `https://calendly.com/elizabethclinicflow/30min`. Rename/rebrand the Calendly account/event to Elizabeth Adeyeye later, then update links in `index.html`.

## Push to GitHub

From this folder:

```bash
git init
git add .
git commit -m "Build Elizabeth Adeyeye portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/elizabeth-adeyeye-portfolio.git
git push -u origin main
```

Create the empty GitHub repository first, or use GitHub Desktop if preferred. Do not commit `.env` files or passwords.

## Deploy on Vercel

1. Go to Vercel and choose **Add New → Project**.
2. Import the GitHub repository.
3. Framework preset: **Other** / static site.
4. Build command: leave empty.
5. Output directory: leave empty / root.
6. Deploy.

Recommended free Vercel subdomain to try first:

```text
elizabeth-adeyeye.vercel.app
```

If that exact project name/subdomain is unavailable, try:

```text
elizabethadeyeye.vercel.app
elizabeth-adeyeye-studio.vercel.app
byelizabethadeyeye.vercel.app
```

Availability is not guaranteed until checked in Vercel during project creation.

## Custom domain later

A `.com` domain is not included free with Vercel/GitHub. It must be checked, registered and paid for by Tems through a registrar or Vercel Domains, then connected in Vercel project settings.

Check in this order:

1. `elizabethadeyeye.com` — first choice
2. `elizabethadeyeye.studio`
3. `byelizabethadeyeye.com`
4. `elizabethadeyeye.co`

Do not assume any domain is available or owned until registration is completed. After buying/connecting a custom domain, update `og:url` in `index.html` to the final domain.

## Before sharing publicly

- Confirm the Calendly link opens correctly.
- Rename Calendly branding to Elizabeth Adeyeye when possible.
- Check the live Vercel URL on mobile.
- Add the final portfolio link to LinkedIn Featured, Instagram and Facebook only after the live page is verified.
- Replace concept projects with real, permission-based client proof later; do not add testimonials until they are genuine.
