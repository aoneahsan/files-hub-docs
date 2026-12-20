// Local Docusaurus plugin: the docs feed. Every page goes into /feed.xml (RSS 2.0, newest first) and the readable
// /feed page, dated by the `last_update` in its front matter, so a date moves only when someone changes the words.
// The build stops when a page is missing from static/llms.txt or a script carries a folder name from this machine.
//
// Registered in docusaurus.config.ts (plugins: ['./plugins/feed.js']).

const fs = require('fs');
const path = require('path');

const MAX_ITEMS = 50;

const escapeXml = (value) =>
  value.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]);

/** The RSS file for a list of `{title, description, permalink, date}`. */
function renderRss(items, site) {
  const entries = items.map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${site}${item.permalink}</link>
      <guid isPermaLink="true">${site}${item.permalink}</guid>
      <pubDate>${new Date(item.date).toUTCString()}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FilesHub Docs</title>
    <link>${site}/</link>
    <atom:link href="${site}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>New and changed pages in the FilesHub documentation.</description>
    <language>en</language>
    <lastBuildDate>${new Date(items[0].date).toUTCString()}</lastBuildDate>
${entries.join('\n')}
  </channel>
</rss>
`;
}

/** Throws when a docs page has no Markdown link in llms.txt. */
function assertListedInLlms(docs, site, outDir) {
  const llms = fs.readFileSync(path.join(outDir, 'llms.txt'), 'utf8');
  const missing = docs.filter((doc) => !llms.includes(`](${site}${doc.permalink})`));
  if (missing.length > 0) {
    throw new Error(`static/llms.txt does not link: ${missing.map((doc) => doc.permalink).join(', ')}`);
  }
}

/** Throws when a browser script carries this checkout's absolute path. */
function assertNoLocalPaths(outDir, siteDir) {
  const jsDir = path.join(outDir, 'assets', 'js');
  const forms = [siteDir.split(path.sep).join('/'), siteDir.split(path.sep).join('\\\\')];
  for (const file of fs.readdirSync(jsDir).filter((name) => name.endsWith('.js'))) {
    const text = fs.readFileSync(path.join(jsDir, file), 'utf8');
    if (forms.some((form) => text.includes(form))) throw new Error(`${file} carries a local folder path`);
  }
}

module.exports = function feedPlugin({ generatedFilesDir }) {
  let docs = [];
  return {
    name: 'docs-feed',
    async allContentLoaded({ allContent, actions }) {
      docs = allContent['docusaurus-plugin-content-docs'].default.loadedVersions[0].docs
        .filter((doc) => !doc.unlisted && !doc.draft)
        .map(({ permalink, title, description, lastUpdatedAt }) => ({ permalink: permalink.replace(/\/?$/, '/'), title, description, date: lastUpdatedAt }))
        .sort((a, b) => b.date - a.date || a.permalink.localeCompare(b.permalink));
      const undated = docs.filter((doc) => !doc.date);
      if (undated.length > 0) throw new Error(`no last_update on: ${undated.map((doc) => doc.permalink).join(', ')}`);

      const file = await actions.createData('items.json', JSON.stringify(docs.slice(0, MAX_ITEMS)));
      actions.addRoute({
        path: '/feed',
        component: '@site/src/components/FeedPage.tsx',
        exact: true,
        modules: { items: `@generated/${path.relative(generatedFilesDir, file).split(path.sep).join('/')}` },
      });
    },
    async postBuild({ siteDir, outDir, siteConfig }) {
      fs.writeFileSync(path.join(outDir, 'feed.xml'), renderRss(docs.slice(0, MAX_ITEMS), siteConfig.url));
      assertListedInLlms(docs, siteConfig.url, outDir);
      assertNoLocalPaths(outDir, siteDir);
    },
  };
};
