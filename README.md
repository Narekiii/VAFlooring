# V & A Flooring website

Marketing website for V & A Flooring, a family-owned flooring materials and installation
company in Los Angeles (since 1999). Built with Next.js (App Router), TypeScript and CSS
Modules. No UI framework or CSS library.

Before launch, work through **[HANDOFF.md](HANDOFF.md)**: it lists the business details and
configuration that are still missing.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run typecheck
```

Node 20.9 or newer. Deploys to Vercel with no extra configuration; set the environment
variables below in the Vercel project settings.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production domain, e.g. `https://www.example.com`. Enables canonical URLs, `sitemap.xml` and indexing. While empty, every page is `noindex` and `robots.txt` disallows crawling, so previews are not indexed. |
| `ESTIMATE_WEBHOOK_URL` | HTTPS endpoint that receives each estimate request as JSON (Zapier, Make, a CRM intake URL, Formspree…). |
| `ESTIMATE_WEBHOOK_SECRET` | Optional. Sent as the `X-Webhook-Secret` header. |
| `RESEND_API_KEY`, `ESTIMATE_EMAIL_TO`, `ESTIMATE_EMAIL_FROM` | Email delivery through Resend. `ESTIMATE_EMAIL_TO` accepts a comma-separated list; the sender must be on a domain verified in Resend. |

**Current setup:** the estimate and contact forms post directly from the visitor's browser to
[Web3Forms](https://web3forms.com) (`src/lib/web3forms.ts`), which emails each submission to the
inbox tied to the access key. Web3Forms' free plan blocks server-side calls, so the browser sends it.
The form shows "sent" only when Web3Forms answers `success: true`. The `/api/estimate` and
`/api/contact` routes below remain available as an alternative (webhook or Resend).

The API routes need **at least one** delivery destination. With none configured, the API
returns `503` and the form tells the visitor their request was **not** sent. The form never
reports success unless a destination accepted the request.

## Where things live

```
src/
  app/                    Routes (one folder per page), metadata, sitemap, robots, icons
    tokens.css            Brand tokens: color, type scale, spacing (mirrored in lib/brand.ts)
    api/estimate/         Estimate request handler (validation + delivery)
  components/
    brand/                Logo component and generated logo path data
    layout/               Header, mobile menu, footer
    home/                 Homepage sections (some reused on other pages)
    ui/                   Buttons, sections, page hero, figure, steps, lists
    projects/, materials/, contact/
  content/                Editable content and configuration
    site.ts               Business details. null fields are hidden everywhere.
    images.ts             Image manifest (illustrative vs company photography)
    projects.ts           Verified projects (empty until supplied) and property types
    materials.ts          Selection guidance; flooring categories (unpublished)
    navigation.ts         Routes and menus
  lib/                    SEO helpers, structured data, form validation, brand tokens
public/brand/             Logo SVGs and app icons
docs/brand-reference.html Brand reference (logo, color, typography)
design-source/            Scripts that generate the logo, renderings and social image
```

## Common edits

**Add a phone number, email, address or hours.** Fill in `src/content/site.ts`. They appear in
the footer, the estimate page, the call-to-action sections and the structured data
automatically.

**Add a completed project.** Put photographs in `src/assets/images/`, then add an entry to
`projects` in `src/content/projects.ts` with `kind: "company"` images. Optional fields you
leave out are not shown. Adding `story` paragraphs creates a detail page at
`/projects/<slug>`. Filters on the Projects page appear automatically once two or more
property types have projects. The homepage shows the first three projects.

**Replace an illustrative image with real photography.** Swap the import in
`src/content/images.ts`, update the `alt` text and set `kind: "company"`; the
"Illustrative rendering" label disappears.

**Publish flooring categories.** In `src/content/materials.ts`, write a description and set
`published: true` for each category V & A Flooring confirms it stocks or installs.

## Shaw Floors collection pages (authorized retailer)

V & A Flooring Inc is an authorized Shaw Floors retailer. `src/lib/shaw-collections.ts` turns the Shaw
records in `public/catalog/*.json` into one page per collection at
`/products/brands/shaw-floors/<collection>-<type>` (vinyl, hardwood, laminate, carpet and tile). Width,
size and finish variants of one line share a page; collections with fewer than 3 colors stay on the brand
page only. Page text, "good uses" and comparisons are generated from Shaw's published specs, never
copied from shawfloors.com. Each page also has a share image (`opengraph-image.tsx`), an entry in the
sitemap with its color photos, and a section in `/llms.txt` and `/llms-full.txt`.

**Refreshing Shaw products** (every 3–4 months, or when Shaw adds or drops lines): put the new Shaw
export in the Mohawk/Shaw import folder and run `python3 scripts/catalog/transform.py <regional> <out>
<mohawk-shaw-folder>`, then build. New collections get pages, dropped ones disappear, and the sitemap
and AI files update automatically.

**Analytics events** (Google Tag Manager `GTM-PF89DGFP`, see `src/lib/track.ts`): `generate_lead`
(estimate or contact form sent; includes `shaw: true` for Shaw requests), `ask_about_floor`,
`phone_click` and `email_click`. In GTM add a GA4 Event tag for each with a Custom Event trigger, then mark
`generate_lead` as a key event in GA4.

**IndexNow** (Bing, which also feeds Copilot and ChatGPT search): after a deploy run
`node scripts/indexnow.mjs /products/brands/shaw-floors`. The key file is in `public/`.

## Accessibility and quality notes

- Color pairs are checked against WCAG 2.2 AA (ratios are listed in `tokens.css` and the
  brand reference). Brass is never used for text on light backgrounds.
- Skip link, visible focus styles, keyboard-operable mobile menu (focus contained, Escape to
  close), native `<details>` accordion, labelled form fields with inline and summary errors.
- Motion is limited to hover and state changes and is disabled under
  `prefers-reduced-motion`.
- Fonts (Libre Baskerville and Inter, SIL Open Font License) are self-hosted and subset; images
  use `next/image` with blur placeholders and fixed aspect ratios to avoid layout shift.
