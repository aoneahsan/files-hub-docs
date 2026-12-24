# Search-console fix log: files-hub-docs

Newest first. Not published: excluded in `docusaurus.config.ts` and `plugins/raw-docs.js`.

## Lighter first load · 2026-12-23

Status: live, gh-pages e1504df3 (main d51a78b); 15 files on the live site equal the build.

SEO-33 and SEO-34, the speed checks. The home page's start-up script goes from 503,125 to 398,961 bytes: React sits in its own file, the code highlighter loads with the first code block, and links on screen are fetched one at a time. Long pages lay out their lower blocks as they come near, and a section link lays out the whole page first so it lands on its heading. Text links are underlined and the light code colours reach 4.5:1.

## Search and answer-engine pass · 2026-12-20

Before: 16 search checks and 5 answer-engine checks open on the build. After: none open on the build; the live result is below.

| What was wrong | Fix |
|---|---|
| Thin front page, no date, no questions, no prices | `src/pages/index.tsx`, words in `src/data/home.ts` |
| 56 descriptions too long or short, 21 titles | front matter; the old title stays as the sidebar label |
| Addresses without a slash, which GitHub Pages 404s when one is added | `trailingSlash: true`; page links are now `.md` paths, so the build checks them |
| Tag pages that repeated the sidebar | tags removed, four redirects |
| Structured data said the price is $0 and called a person an organization | one graph in `docusaurus.config.ts`; the app and its real prices on the front page only |
| No `/ecosystem/`, icons, manifest or article data | `src/pages/ecosystem.tsx`, `static/`, `seo/finish.mjs` as the last build step |
| Two answers said a restricted key is safe in a browser | `docs/faq.md`, `docs/getting-started/api-key-restrictions.md`: client keys only |
| Share image was an SVG, which most sites do not show | `static/img/social-card.png` |

**Live result**, gh-pages `4b206d32`: 71 of 71 pages answer 200, IndexNow 200, every answer-engine check passes. Two search checks stay open, both
speed on a simulated phone: performance 83 to 86 (target 90), main thread blocked for 546 to 790 ms (target 200). The same test on another site
built with this framework reads the same, so the cost is the framework's own start-up script. Removing the code highlighter from the front page
did not change the live figure.

**Pending:** the speed above, ten languages.

## files-hub-docs#2: feed and llms.txt, audit of 2026-11-27 · 2026-12-20

Status: live since 2026-12-20, commit `07cb467`, gh-pages `afa80d2c`. Rendered at 1440 and 390, light and dark; IndexNow 200.

| Box | What was wrong | Fix | Check | Live proof |
|---|---|---|---|---|
| llms.txt | two links; the page list was plain text and missed 12 pages | `static/llms.txt`: a Product list and every docs page as `[name](url): one line` | the build stops when a page is not linked (seen failing with `/api/jobs` removed) | 73 links live |
| FEED-1 | no feed | `plugins/feed.js`: `/feed.xml`, RSS 2.0, the 50 pages that changed last, dated by `last_update` in each page. `/feed` is the same list for people | the build stops when a page has no date | 200, `application/xml`, 50 items; W3C feed validator: valid, 0 errors, 0 warnings |
| FEED-2 | no feed link in the head | `docusaurus.config.ts` `headTags` | none | in the served pages |
| FEED-3 | robots.txt named only the sitemap | `static/robots.txt` | none | live |

Also: the build now stops if a browser script carries a folder path from the building machine.

**Retest:** `curl -sI https://fileshub-docs.zaions.com/feed.xml` · `curl -s https://fileshub-docs.zaions.com/llms.txt | grep -c '](https'`

### 2026-12-23 · seo-submit · docs

- IndexNow: 71 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:fileshub-docs.zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: 2 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:fileshub-docs.zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:fileshub-docs.zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · keystores and notes · docs

- gh-pages `1aed049`, live and serving the new bundle
- IndexNow: 6 changed addresses, 200
