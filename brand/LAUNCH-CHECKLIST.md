# Launch checklist for the new site (concept/ -> live)

Ready (done and checked, 2026-12-01)
- [x] Page, styles, motion script, self-hosted fonts + licences (concept/fonts)
- [x] Title, description, canonical, theme colour, Open Graph + Twitter card, og.png
- [x] Person + WebSite JSON-LD (sameAs: GitHub, LinkedIn), parses OK
- [x] llms.txt, sitemap.xml, robots.txt, 404.html, favicon.svg, skip link
- [x] All outbound links return 200 (LinkedIn blocks bots, shows 999)
- [x] No console errors; no sideways scroll at phone width

Needs the owner
- [ ] Replace placeholders with real material:
      - hero: wide photo of a fire temple (concept/index.html, `.stage .ph`)
      - two screenshots with DEMO data only (`.shots .ph`)
      - his own photo (where it should appear: to decide)
- [ ] Owner's final yes to publish

At launch (me)
1. Delete the `<meta name="robots" content="noindex">` line in concept/index.html.
2. Copy concept/* into public/ (replace old files; keep public/google00c6f924bdae833a.html).
3. git commit + push, then `cf pages deployments create zahanturel --branch main`.
4. Check live: page, css, js, fonts, og.png, llms.txt, sitemap.xml, 404.
5. Search Console: inspect https://zahanturel.pages.dev/ -> Request indexing; re-check the sitemap.
6. Then: upload brand/next banners (owner), update GitHub README + LinkedIn wording.
