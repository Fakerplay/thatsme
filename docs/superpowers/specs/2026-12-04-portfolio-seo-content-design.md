# Portfolio SEO and Content Launch Design

## Goal

Publish a coherent, search-friendly expansion of Shubham Shinde’s portfolio that explains his work and services, gives prospective clients a clear contact path, and adds useful editorial content grounded in published projects.

## Confirmed direction

- Keep `https://studioshubham.vercel.app/` as the canonical domain.
- Use “7+ years” of design experience, including freelance work starting in 2019.
- Do not publish rates or cost-guide articles.
- Publish four practical articles: logo vs brand identity, a rebranding checklist for Indian startups, choosing a brand designer in Bengaluru, and Webflow vs WordPress for a small-business website. Link to relevant portfolio projects and avoid unsupported project claims.
- Keep Search Console verification. Do not add GA4 until the user supplies a Measurement ID; existing Vercel analytics remain in place.
- Do not redirect or modify any other domain or project.

## Approach

Extend the existing Astro site patterns. Keep the current visual identity and shared `Portfolio` shell. Add Services, Contact, Blog index, and four BlogPosting routes. Update homepage/About copy and navigation to make these pages discoverable. Keep interactive work under Experiments. Extend the hand-maintained sitemap with the new canonical routes and meaningful modification dates, and add person/service/article structured data where it describes visible content.

## Content rules

- Use plain, first-person copy consistent with the current portfolio.
- Describe the user as a Design Lead, Art Director, and hands-on designer; do not make the site sound like a generic SEO landing page.
- State no rates; explain that project scope is discussed from a brief.
- Keep claims limited to confirmed biography and details visible in existing case studies.
- Each article answers its main question early, uses scannable headings, and links to related posts and relevant case studies.

## Release and verification

Build the site, inspect generated routes and metadata, push the launch branch to the configured production branch, and verify the production pages and sitemap over HTTPS. Preserve the existing dirty local checkout and do not create or configure GA4 without its ID.
