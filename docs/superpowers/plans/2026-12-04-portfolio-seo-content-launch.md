# Portfolio SEO and Content Launch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the approved SEO and content improvements to the current Astro portfolio.

**Architecture:** Use the shared `Portfolio.astro` shell and existing project data. Add a Blog content collection rendered through the existing editorial article styling, plus focused Services and Contact pages. Keep canonical metadata centralized in `seo.js` and the sitemap endpoint.

**Tech Stack:** Astro 7, content collections, Astro components, JSON-LD, hand-written XML sitemap, Vercel.

## Global Constraints

- Canonical origin is `https://studioshubham.vercel.app/`.
- Use “7+ years”; design career began in 2019.
- Publish no public prices, cost guides, invented availability promises, or unsupported work claims.
- Preserve Search Console verification and current Vercel analytics; add no GA4 snippet without a user-provided Measurement ID.
- Do not alter external domains or other repositories.

---

### Task 1: Add editorial content and routes

**Files:**
- Modify: `src/content.config.js`
- Create: `src/content/blog/logo-vs-brand-identity.md`
- Create: `src/content/blog/rebranding-checklist-indian-startups.md`
- Create: `src/content/blog/brand-designer-bengaluru-how-to-hire.md`
- Create: `src/content/blog/webflow-vs-wordpress-small-business-india.md`
- Modify: `src/components/JournalArticle.astro`
- Create: `src/pages/blog/index.astro`
- Create: `src/pages/blog/[slug].astro`

- [ ] Define a validated `blog` content collection with title, description, slug, publication date, category, keywords, and reading time.
- [ ] Write four useful articles grounded in case studies already in `src/content/projects/`; put a direct answer near the top and include relevant internal links.
- [ ] Extend `JournalArticle.astro` so Blog posts use `/blog/` navigation, BlogPosting schema, readable metadata, and a `/contact/` CTA while existing experiment pages retain their current presentation.
- [ ] Build a responsive `/blog/` listing with article titles, summaries, categories, dates, and descriptive links.
- [ ] Generate static article routes from the collection and set canonical URLs from the existing portfolio origin.

### Task 2: Clarify services, contact, and biography

**Files:**
- Modify: `src/pages/index.astro`
- Modify: `src/pages/about.astro`
- Create: `src/pages/services.astro`
- Create: `src/pages/contact.astro`
- Modify: `src/components/Navigation.astro`
- Modify: `src/components/Postcard.astro`

- [ ] Preserve the homepage art direction while explaining Shubham’s Design Lead, Art Director, and hands-on roles, confirmed 7+ years, and selected service areas.
- [ ] Add service sections for brand identity, website design, and art direction/motion, each linked to relevant published case studies.
- [ ] Add a contact page with a direct email CTA and a short brief checklist; do not promise turnaround or availability.
- [ ] Add Services, Blog, and Contact to navigation without restoring a Journal destination; keep Experiments as its own existing section.
- [ ] Remove the retired `ssspace.vercel.app` link from the postcard; do not configure a redirect.

### Task 3: Complete metadata and discovery

**Files:**
- Modify: `src/lib/seo.js`
- Modify: `src/pages/sitemap.xml.js`
- Modify: `robots.txt` only if the existing sitemap declaration needs correction.

- [ ] Add appropriate BlogPosting, Service, and ContactPage metadata through the existing shared SEO pipeline.
- [ ] Keep the primary origin and existing Search Console verification file unchanged.
- [ ] Include Services, Contact, Blog index, and all four article routes in the sitemap; apply truthful modification dates to pages updated by this release.
- [ ] Link each article to relevant projects, Services, Contact, and at least two related articles; link from the homepage and Services page to useful content.

### Task 4: Build and publish

**Files:**
- No additional source files.

- [ ] Run `npm run build` from the isolated launch worktree.
- [ ] Inspect generated pages, canonicals, JSON-LD, and sitemap for route or placeholder errors.
- [ ] Commit the scoped launch changes on the isolated branch and push to the configured production branch.
- [ ] Verify the live homepage, Services, Contact, Blog, one article, and sitemap over HTTPS.

## Acceptance checks

- Build completes successfully.
- All new routes return successfully and have unique titles, descriptions, canonicals, and appropriate structured data.
- No cost figures, `[confirm]` markers, retired-site links, or GA4 placeholder IDs appear in published HTML.
- Search Console verification endpoint remains present.
