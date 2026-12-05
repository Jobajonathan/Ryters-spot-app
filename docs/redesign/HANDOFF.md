# Ryters Spot website redesign: handoff

Branch: `redesign/glass-preview` (local only, not pushed, not deployed).
Status: **private review**. The live site (theryters.com), Vercel, Google Analytics and Google Business Profile have not been changed.

## 1. How to review

```powershell
npm run build
npx next start -p 3100
```

Then open http://localhost:3100. A gitignored `.env.local` points Supabase at an unreachable address, so the preview never touches production data. As a result, Insights shows its empty state and a real form submission shows the error state, which is intended.

Every non-production build shows a yellow "Private preview" ribbon, sends `noindex, nofollow` and serves a `robots.txt` that blocks all crawlers. A Vercel preview deployment of this branch would behave the same way.

## 2. Page sitemap

| Page | URL | Primary search intent | H1 |
|---|---|---|---|
| Home | `/` | Research and product development company in Nigeria | Build what customers need. Launch it with confidence. |
| Services | `/services` (sections: `#digital-launch`, `#product-discovery-development`, `#knowledge-products-systems`, `#research-intelligence`) | Digital launch, product discovery and product development services | Start with the problem you need to solve. |
| About | `/about` | Who Ryters Spot is | Better decisions before the build. Better work after it. |
| Insights | `/insights` (+ `/insights/[slug]`) | Practical articles | What we’re learning about building and launching. |
| Contact | `/contact` (`?service=` preselects the project type) | Contact / enquiry | Tell us what you’re working on. |
| Privacy | `/privacy` | — | Privacy notice |
| Terms | `/terms` (kept, footer only) | — | Terms of service |
| Client Portal | `/login` (unchanged; `/signup`, `/dashboard` unchanged) | — | — |

Navigation: Services, About and Insights. "Client Portal" is a secondary utility link, and "Discuss your project" is the primary CTA.

`/sitemap.xml` lists only the public pages above plus published Insights posts. `robots.txt` references it in production only.

## 3. URL map and redirects (308, in `next.config.ts`)

| Old URL | New URL | Reason |
|---|---|---|
| `/blog` | `/insights` | Section renamed |
| `/blog/:slug` | `/insights/:slug` | Section renamed; existing post slugs carry over |
| `/get-started` | `/contact` | Merged into contact |
| `/services/product-management` | `/services#product-discovery-development` | Same service, new name |
| `/services/ai-automation` | `/services#knowledge-products-systems` | Workflows now live here |
| `/services/edtech` | `/services#knowledge-products-systems` | Curricula/learning materials now live here |
| `/services/writing` | `/services#knowledge-products-systems` | Reports/briefs now live here; academic long-form support removed from the site |
| `/account` | `/login` | Existing redirect, kept |

Unchanged: `/`, `/services`, `/about`, `/contact`, `/privacy`, `/terms`, `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/dashboard/*`, `/admin/*`, `/api/*`.

Tested locally: each redirect resolves in a single hop to a 200 page with no loops. An unknown Insights slug returns 404.

## 4. What changed in the code

- `src/app/(public)/site.css`: the forest-glass theme, scoped under `.rs` so the portal and admin are untouched.
- `src/components/site/`: the reusable component set:
  - `Glass` (translucent tinted panel; `blur` only where content sits behind it), `Frost` (light proof panel), `Solid` (long copy and forms)
  - `DiscussButton` (primary CTA, always tracked), `PageHero`, `Breadcrumb`, `FlowDiagram`, `CtaBand`
  - `SiteHeader`, `SiteFooter`, `ConsentBanner`, `Analytics`, `TrackedLink`, `ServiceSchema`
- Glass fallbacks: there's a solid background where `backdrop-filter` is unsupported or the visitor prefers reduced transparency. Blur is switched off on screens ≤720px. Lime buttons are solid with dark text (13.2:1).
- `src/app/api/contact/route.ts`:
  - **Fixed a live bug.** The current live form sends one name field but the API required `last_name`, so enquiries were very likely being rejected with "Please fill in all required fields." Please check the `enquiries` table for recent rows to confirm.
  - Also added: HTML escaping in emails, a honeypot, and optional website/timing/budget appended to the stored message (no database change).
  - Success now means "saved". Email notifications are best-effort, so a saved enquiry is never reported as failed.
- Removed: old `Navbar`/`Footer`, the `/services/[slug]` pages, `/get-started`, `/blog` (moved to `/insights`), and the duplicate root `src/app/page.tsx`. The placeholder blog posts are gone.

## 5. Measurement (GA4)

**Existing installation:** the old root layout loaded GA4 only if `site_content.ga4_measurement_id` was set in Supabase. On 5 December 2026 the live homepage HTML contained no Google tag, so the ID is probably empty and **there is no analytics baseline**.

The new setup is still one installation for the whole app (`src/components/site/Analytics.tsx`), so there's no duplicate tag. It is configured as follows:
- Loads only when `VERCEL_ENV === 'production'` **and** a valid `G-` ID is stored. Local and preview traffic never reaches production reports.
- Nothing loads from Google until the visitor chooses "Allow analytics" in the cookie banner. "Essential only" stops collection and removes `_ga` cookies. "Cookie settings" in the footer and on the privacy page reopens the banner. Visitors who don't allow analytics aren't counted, so GA4 figures will undercount real traffic and leads; keep the lead log as the source of truth.
- Note: the ID is read at build time for static pages, so **redeploy after setting or changing it**.

Events (no names, emails, phone numbers or form text are ever sent):

| Event | Fires when | Parameters |
|---|---|---|
| `service_card_click` | A "two ways to start" card link is clicked on the homepage | `service`, `location` |
| `cta_click` | Any "Discuss your project" button is clicked | `cta`, `location`, `service?` |
| `form_start` | First focus on a contact form field (once per page view) | `form`, `service?` |
| `generate_lead` | **Only** after `/api/contact` returns `{ success: true }`, once per submission | `form`, `service` |

Tested in the local preview with `gtag` and `fetch` stubbed in the browser:
- `cta_click` and the service carry-through worked.
- An empty submit showed field errors, with no lead event.
- `form_start` fired once.
- A server failure showed the error and kept the answers, with no `generate_lead`.
- A simulated accepted response fired `generate_lead` exactly once.
- A refresh does not re-fire it, because the success state isn't persisted.
- **Not tested against a real GA4 property. Don't treat it as live until DebugView confirms it.**

### Owner setup steps (needs your Google account)
1. In GA4, use the approved Ryters Spot property (or create one) and copy the Measurement ID (`G-…`).
2. Admin → Data collection → Data filters: confirm the *Internal traffic* filter exists. Optionally define internal IPs.
3. Admin → Data display → Custom definitions: create event-scoped dimensions for `service`, `location` and `cta`.
4. Admin → Data display → Events: after the first `generate_lead` arrives, mark it as a **key event**.
5. In the portal admin, save the ID to `site_content.ga4_measurement_id`, then redeploy production.
6. Verify in DebugView (Tag Assistant): a single `page_view` per page, events as above, consent state changes on accept/decline, and nothing from preview URLs.
7. Report: Explore → Funnel: session source/medium → `service_card_click` (by `service`) → `form_start` → `generate_lead`.

### Lead log
Track results outside GA4 in `docs/redesign/lead-log-template.csv` (or a shared sheet with the same columns): qualified enquiry, call booked, paid engagement. This keeps traffic separate from results.

### Baseline
- Analytics baseline: **none available** (no tag found).
- Enquiry baseline: export the count of `enquiries` rows per month for the last 6 months from Supabase before launch. Given the bug above, expect it to be low or zero.

## 6. Google Business Profile workstream

Not created, claimed or edited. This needs the owner's decision.

1. **Eligibility.** Google requires in-person contact with customers during stated hours, either at a staffed location or by travelling to customers (a service-area business). The site describes Ryters Spot as remote-first, so it **probably does not qualify** unless you meet clients in person in Abuja.
   - If you don't, record "not eligible: online-only" and rely on the website, Search Console and SEO.
   - Don't use a virtual office or borrowed address.
2. **Existing listing.** Search Google Maps and business.google.com for "Ryters Spot" while signed in as the owner. If a listing exists, claim or verify it rather than creating a duplicate.
3. **If eligible and approved:**
   - Primary category: something close to "Business development service" or "Marketing consultant". Pick the most accurate one available.
   - Description, services list (Digital Launch, Product Discovery & Development, Knowledge Products & Systems, Research), phone, `hello@theryters.com` and website URL.
   - Hide the address and set service areas if you have no customer-facing premises.
   - Add branded photos (logo and cover).
   - Tag the website link: `https://theryters.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
4. Keep the name, phone and URL identical to the website footer.
5. Add a Maps or profile link to the site **only after** the listing is verified.

## 7. Search Console and launch checks

1. Verify `https://theryters.com` in Google Search Console with a Domain property (DNS TXT). Bing verification is already in the metadata.
2. After launch approval, submit `https://theryters.com/sitemap.xml`.
3. On production, confirm `robots.txt` shows `Allow: /` with the sitemap line, and that the page source has no `noindex`. The environment switch depends on `VERCEL_ENV`.
4. Use URL Inspection on `/` and a service page, then request indexing.

## 8. Checklist

### Ready and tested locally
- [x] All pages build (`next build`); lint clean on changed files (one existing warning about the Google Fonts link)
- [x] All routes return 200; old URLs redirect in one hop; unknown article returns 404
- [x] Preview is noindex; robots blocks all crawlers outside production
- [x] Mobile (375px, real viewport): no horizontal overflow; menu opens and closes, Esc closes and returns focus
- [x] Skip link, visible focus rings, labelled fields, errors announced, first invalid field focused
- [x] Contrast measured on rendered backgrounds:
  - warm white on hero 13:1 and on glass 6–10:1
  - muted text ≥4.9:1 on the lightest glass
  - body muted on cream 6.8:1
  - lime CTA 13.2:1
- [x] Contact form: validation, server-error state with retry, success state; lead event fires once only on acceptance
- [x] Contact API: rejects bad email and malformed JSON; honeypot submissions are discarded

### Needs owner access or approval
- [ ] Approve all page copy, mission and vision (drafts from the brief)
- [ ] Approve budget bands on the contact form (₦1m / ₦5m are placeholders; remove the field if preferred)
- [ ] Approve the revised privacy notice, analytics section included, and update its "Last updated" date
- [ ] Confirm "reply within one working day" is a commitment you can keep (carried over from the old site)
- [ ] Confirm the contact bug on the live site by checking the `enquiries` table; consider hot-fixing `main` before the redesign ships
- [ ] GA4 property, key event and DebugView verification (section 5)
- [ ] GBP eligibility decision (section 6)
- [ ] Search Console verification and sitemap submission (section 7)
- [ ] Deploy a Vercel preview of this branch and review on real phones, including iOS Safari for blur
- [ ] Merge and deploy to production

### Removed after review (5 December 2026)
The owner asked for a simple site. These were dropped:
- The Our Work section and the Ryters Spot redesign case study, plus the homepage "Redesigning Ryters Spot" panel and before/after screenshots
- The separate service sub-pages (merged into `/services` sections)
- The homepage capabilities strip

### Not done (out of scope or needs facts)
- No client work on the site. Client names and figures stay private.
- No Insights articles (none written; the empty state is honest)

## Insights articles

Articles live as Markdown files in `src/content/insights/`. Front matter holds the title, slug, category, excerpt, search keywords, display order and an optional `date: YYYY-MM-DD`. Without a date, no date is shown. A post published from Admin → Blog Posts with the same slug replaces the file version.

The old blog had three placeholder titles with no articles behind them. They have been written in full under the same slugs (`research-before-product-decisions`, `turning-expertise-into-knowledge-systems`, `from-idea-to-usable-roadmap`), so `/blog/<slug>` redirects reach real pages.
