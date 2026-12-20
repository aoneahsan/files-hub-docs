# Search-console fix log: files-hub-docs

Newest first. Not published: excluded in `docusaurus.config.ts` and `plugins/raw-docs.js`.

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
