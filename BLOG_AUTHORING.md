# Publishing a Deepsara blog article

Articles are managed in `lib/content.ts` in the `articles` array. Add one object with a unique lowercase `slug`, title, category, excerpt, ISO date (`YYYY-MM-DD`), author, featured image path, image alt text, and section headings/text. Optional `seoTitle` and `seoDescription` override the article metadata.

Put the image in `public/images/` and reference it as `/images/filename.ext`. The article automatically receives a page at `/blog/<slug>`, a canonical URL, Article structured data, a card on `/blog`, and a sitemap entry. Run `npm run build` before publishing.
