# Blog publishing workflow

The public landing page is `/blog` (`blog.html`). It currently lists topics for future articles, not published posts.

To publish an approved article:

1. Create `blog/<slug>.html` using the blog landing page's header, navigation, footer and shared CSS; use an `article` element for the content, a unique title, description, canonical URL and Article JSON-LD with accurate authorship and dates.
2. Add a linked article card to the landing page, above the planned-topic section, with its actual date and summary. Add an accessible link back to `/blog` on the article.
3. Include the URL and actual publication date in `sitemap.xml`; update the changelog.
4. Review factual claims and sources, distinguish forecasts from established facts, and obtain approval of the copy before publishing under a named author. Use GitHub preview deployments to test the links and layout before merging to production.

Vercel clean URLs serve each article at `/blog/<slug>`. A CMS is not configured; new articles are added as version-controlled HTML.
