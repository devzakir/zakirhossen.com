// check.mjs — build-output assertions. Run AFTER `npm run build`.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';

const fail = (m) => { console.error('FAIL:', m); process.exitCode = 1; };
const ok = (m) => console.log('ok -', m);

// Read the canonical origin from astro.config rather than hardcoding it, so a
// domain change is a one-line edit there and these assertions still bite.
const SITE = readFileSync('astro.config.mjs', 'utf8').match(/site:\s*'([^']+)'/)?.[1];
if (!SITE) { fail('could not read `site` from astro.config.mjs'); process.exit(1); }
ok(`site origin: ${SITE}`);

if (!existsSync('dist/index.html')) {
  fail('dist/index.html missing — did you run `npm run build`?');
  process.exit(1);
}
const html = readFileSync('dist/index.html', 'utf8');

const must = [
  ['<html lang="en"', 'root html lang=en'],
  ['property="og:title"', 'og:title tag'],
  ['name="description"', 'meta description'],
  ['rel="canonical"', 'canonical link'],
  ['noto-sans-bengali-400.woff2', 'bangla @font-face src'],
];
for (const [needle, label] of must) {
  html.includes(needle) ? ok(label) : fail(`${label} — missing: ${needle}`);
}

// English-first manifesto lines (Bangla kept as accent, not asserted)
const fights = [
  'Married young',
  'Learning every day',
  'Character is built slowly',
  'From zero to wealth',
  'Everything in the open',
];
for (const f of fights) {
  html.includes(f) ? ok(`fight: ${f}`) : fail(`fight missing: ${f}`);
}
// The name entity: "Zakir Hossen" in <title> and <h1>, and the handle as visible
// text. A handle that lives only in hrefs and JSON-LD does not help the page
// rank for "devzakir".
html.match(/<title>[^<]*Zakir Hossen/) ? ok('home <title> has the name') : fail('home <title> lost "Zakir Hossen"');
html.match(/<h1[^>]*>Zakir Hossen<\/h1>/) ? ok('home <h1> is the name') : fail('home <h1> is not "Zakir Hossen"');
html.includes('>I go by devzakir') ? ok('home shows the devzakir handle as text') : fail('home no longer shows "devzakir" as visible text');

// products + both social lanes present
for (const h of [
  'jugglehire.com',
  'schedulenchill.com',
  'lomeyolabs.com',
  'agencycalm.com',
  'remotecalm.com',
  'lomeyo.com',
  'linkedin.com/in/devzakir',
  '@devzakirbhai',
]) {
  html.includes(h) ? ok(`link: ${h}`) : fail(`link missing: ${h}`);
}

for (const f of [
  'dist/robots.txt',
  'dist/sitemap-index.xml',
  'dist/og-v1.png',                        // social cards break silently without it
  'dist/fonts/noto-sans-bengali-400.woff2', // @font-face src — 404s if absent
  // Avatar srcset. If these go missing the <source> just 404s and every visitor
  // silently falls back to the 45 KB JPEG — no error, only a slower page.
  'dist/zakir-96.webp',
  'dist/zakir-192.webp',
  'dist/zakir-288.webp',
  'dist/now/index.html',
  'dist/projects/index.html',
]) {
  existsSync(f) ? ok(`file: ${f}`) : fail(`missing file: ${f}`);
}

// The stylesheet must stay inlined. If Astro ever emits it as a <link> again the
// page still works, so nothing fails — it just quietly costs a round trip that
// blocks first paint, which is what dropped Lighthouse performance to 98.
html.includes('rel="stylesheet"')
  ? fail('stylesheet is a render-blocking <link> — build.inlineStylesheets regressed')
  : ok('stylesheet inlined (no render-blocking <link>)');

// The inlined sheet ships on EVERY page, so its size is on the critical path of
// every request. Tailwind v4 auto-detects content from the project root, which
// includes the `context` submodule; one markdown file in there once added 20 KB
// of utilities for an unrelated project. `source("../")` in global.css pins the
// scan to src/ — this guard is what tells you if that ever comes undone.
const styleBlock = html.match(/<style>([\s\S]*?)<\/style>/);
if (!styleBlock) {
  fail('no inlined <style> block on /');
} else {
  const kb = styleBlock[1].length;
  kb > 20000
    ? fail(`inlined stylesheet is ${kb} bytes — over 20 KB means Tailwind is scanning outside src/`)
    : ok(`inlined stylesheet ${kb} bytes (under the 20 KB budget)`);

  // The Bangla face carries no Latin glyphs. Without a unicode-range every text
  // node on the page depends on a 108 KB download, which lands inside the LCP
  // window and re-shapes the English lines when it arrives.
  styleBlock[1].includes('unicode-range')
    ? ok('@font-face scoped with unicode-range')
    : fail('@font-face lost its unicode-range — the Bangla woff2 is back on every text node');
}

// The font MUST stay preloaded. Without it Chrome discovers the face during
// layout and fetches it at VeryHigh, the one priority Lighthouse's model counts
// as render-blocking — measured at ~300 ms of First Contentful Paint.
/rel="preload"[^>]*noto-sans-bengali-400\.woff2/.test(html)
  ? ok('Bangla woff2 preloaded (keeps it at High, not VeryHigh)')
  : fail('Bangla woff2 preload missing — layout will fetch it at VeryHigh and block first paint');

// 44 KB is the instanced single-weight file. A jump back towards 108 KB means
// somebody dropped in the full variable font again.
{
  const bytes = statSync('dist/fonts/noto-sans-bengali-400.woff2').size;
  bytes > 60000
    ? fail(`Bangla woff2 is ${bytes} bytes — the variable axis is back, instance it at wght=400`)
    : ok(`Bangla woff2 ${bytes} bytes`);
}

// PostHog stays, but at the end of <body>. In <head> its 2.6 KB stub had to run
// before the browser could reach any content.
const headEnd = html.indexOf('</head>');
const phInit = html.indexOf('posthog.init(');
phInit === -1
  ? fail('PostHog snippet is gone — analytics would stop')
  : phInit < headEnd
    ? fail('PostHog snippet moved back into <head> — it blocks the first paint there')
    : ok('PostHog snippet after </head>');

// Cloudflare Email Address Obfuscation appends a decoder script to every page
// and Lighthouse counts it as render-blocking. The opt-out markers keep it off.
html.includes('<!--email_off-->')
  ? ok('footer email opted out of Cloudflare obfuscation')
  : fail('<!--email_off--> missing — the edge will inject email-decode.min.js again');

// ---- structured data ------------------------------------------------------
// The Person @graph is the whole point of the SEO pass: it's what lets Google
// and AI search resolve "Zakir Hossen" to one entity. Assert it parses and
// carries the identity links, not just that a <script> tag exists.
for (const [file, path] of [
  ['dist/index.html', '/'],
  ['dist/about.html', '/about'],
  ['dist/now/index.html', '/now/'],
  ['dist/projects/index.html', '/projects/'],
]) {
  const page = readFileSync(file, 'utf8');
  const m = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!m) { fail(`${path} — no JSON-LD block`); continue; }

  let data;
  try { data = JSON.parse(m[1]); } catch (e) { fail(`${path} — JSON-LD does not parse: ${e.message}`); continue; }

  const types = (data['@graph'] || []).map((n) => n['@type']);
  for (const t of ['Person', 'Organization', 'WebSite']) {
    types.includes(t) ? ok(`${path} JSON-LD: ${t}`) : fail(`${path} JSON-LD missing ${t}`);
  }

  // Each product must resolve to an Organization founded by this Person, under
  // the same @id the product site uses for itself.
  for (const host of ['jugglehire.com', 'schedulenchill.com']) {
    const org = (data['@graph'] || []).find((n) => n['@id'] === `https://${host}/#organization`);
    org?.founder?.['@id'] === `${SITE}/#person`
      ? ok(`${path} JSON-LD: ${host} founded by the Person`)
      : fail(`${path} JSON-LD: no ${host} Organization with founder = the Person`);
  }

  const person = (data['@graph'] || []).find((n) => n['@type'] === 'Person');
  (person?.sameAs?.length ?? 0) >= 5
    ? ok(`${path} JSON-LD: Person.sameAs (${person.sameAs.length} profiles)`)
    : fail(`${path} JSON-LD: Person.sameAs too thin`);

  // The fixed entity graph shared by every Lomeyo site (context
  // lomeyo/seo-network.md): the Person's @id and url, and worksFor Lomeyo with
  // name + url next to the @id. Every byline on every site links that url.
  person?.['@id'] === `${SITE}/#person` && person?.url === `${SITE}/about`
    ? ok(`${path} JSON-LD: Person @id + url = ${SITE}/about`)
    : fail(`${path} JSON-LD: Person must have @id ${SITE}/#person and url ${SITE}/about, got ${person?.['@id']} ${person?.url}`);
  const works = person?.worksFor;
  works?.['@id'] === 'https://lomeyo.com/#organization' && works?.name && works?.url === 'https://lomeyo.com'
    ? ok(`${path} JSON-LD: worksFor Lomeyo with name + url`)
    : fail(`${path} JSON-LD: worksFor must be Lomeyo's @id with name and url`);
  const SPEC_SAME_AS = [
    'linkedin.com/in/devzakir', 'x.com/devzakir', 'github.com/devzakir',
    'youtube.com/@devzakir', 'youtube.com/@devzakirbhai', 'facebook.com/devzakirbhai',
  ];
  const missingSameAs = SPEC_SAME_AS.filter((h) => !(person?.sameAs ?? []).some((u) => u.replace(/^https:\/\/(www\.)?/, '') === h));
  missingSameAs.length === 0
    ? ok(`${path} JSON-LD: sameAs has every spec profile`)
    : fail(`${path} JSON-LD: sameAs missing ${missingSameAs.join(', ')}`);

  // Trailing slash everywhere — must match what the sitemap emits, or Google
  // sees the sitemap URL and the canonical as two different pages.
  const expected = `${SITE}${path}`;
  const inSitemap = readFileSync('dist/sitemap-0.xml', 'utf8').includes(`<loc>${expected}</loc>`);
  inSitemap ? ok(`${path} in sitemap`) : fail(`${path} — canonical ${expected} not in sitemap`);
  page.includes(`rel="canonical" href="${expected}"`)
    ? ok(`${path} canonical`)
    : fail(`${path} canonical wrong — expected ${expected}`);
}

// Every live product is in the footer of every page, and on /projects/
// (context lomeyo/seo-network.md: zakirhossen.com lists every live product).
{
  const LIVE = ['jugglehire.com', 'schedulenchill.com', 'lomeyolabs.com', 'agencycalm.com', 'remotecalm.com', 'lomeyo.com'];
  const pages = ['dist/index.html', 'dist/about.html', 'dist/projects/index.html', 'dist/now/index.html', 'dist/writing/index.html'];
  for (const f of pages) {
    const page = readFileSync(f, 'utf8');
    const footer = page.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
    const missing = LIVE.filter((h) => !footer.includes(`href="https://${h}"`));
    missing.length === 0 ? ok(`${f} footer lists every live product`) : fail(`${f} footer missing: ${missing.join(', ')}`);
  }
  const projectsPage = readFileSync('dist/projects/index.html', 'utf8');
  const main = projectsPage.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  const missing = LIVE.filter((h) => !main.includes(`href="https://${h}"`));
  missing.length === 0 ? ok('/projects/ lists every live product') : fail(`/projects/ missing: ${missing.join(', ')}`);
  const graph = (() => { try { return JSON.parse(projectsPage.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '')['@graph'] ?? []; } catch { return []; } })();
  const apps = graph.find((n) => n['@type'] === 'CollectionPage')?.mainEntity?.itemListElement?.map((e) => e.item) ?? [];
  const lomeyoApps = apps.filter((a) => LIVE.some((h) => a.url === `https://${h}`));
  lomeyoApps.length === 5 && lomeyoApps.every((a) => a.publisher?.['@id'] === 'https://lomeyo.com/#organization' && a.publisher?.name && a.author?.url === `${SITE}/about`)
    ? ok('/projects/ JSON-LD: 5 Lomeyo products, publisher Lomeyo + author /about')
    : fail('/projects/ JSON-LD: every Lomeyo SoftwareApplication needs publisher Lomeyo (name + url) and author url /about');
}

// /about is the author page every Lomeyo byline links to. It must be a file
// page (about.html → 200 at /about, no trailing-slash redirect), carry a
// ProfilePage for the Person, and link every product.
{
  existsSync('dist/about.html') && !existsSync('dist/about')
    ? ok('/about built as about.html (served at /about, no redirect)')
    : fail('/about must build to dist/about.html only — check FILE_PAGES in astro.config.mjs');
  const page = existsSync('dist/about.html') ? readFileSync('dist/about.html', 'utf8') : '';
  const graph = (() => { try { return JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '')['@graph'] ?? []; } catch { return []; } })();
  graph.some((n) => n['@type'] === 'ProfilePage' && n.mainEntity?.['@id'] === `${SITE}/#person` && n.url === `${SITE}/about`)
    ? ok('/about JSON-LD: ProfilePage with mainEntity = the Person')
    : fail('/about JSON-LD: no ProfilePage pointing at the Person');
  page.match(/<h1[^>]*>About Zakir Hossen<\/h1>/) ? ok('/about <h1> names Zakir Hossen') : fail('/about <h1> lost the name');
  html.includes('href="/about"') ? ok('homepage links /about') : fail('homepage does not link /about');
}

// Links from the page body, not only the nav and byline: /about and /now had
// two each before 2026-12-22, and an own-product review had one.
{
  const body = (f) => (readFileSync(f, 'utf8').match(/<main[\s\S]*?<\/main>/)?.[0] ?? '').replace(/<(header|nav|footer)[\s>][\s\S]*?<\/\1>/g, '');
  for (const [f, href] of [
    ['dist/index.html', '/about'],
    ['dist/index.html', '/now/'],
    ['dist/now/index.html', '/about'],
    ['dist/projects/index.html', '/now/'],
    ['dist/projects/index.html', '/reviews/schedule-and-chill-review/'],
    ...readdirSync('dist/writing', { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => [`dist/writing/${e.name}/index.html`, '/about']),
  ]) {
    body(f).includes(`href="${href}"`) ? ok(`${f} body links ${href}`) : fail(`${f} body lost its link to ${href}`);
  }
}

// Every sitemap URL carries a real <lastmod>. Without it Google has no signal
// to re-crawl, and on a low-authority domain that means never.
{
  const sm = readFileSync('dist/sitemap-0.xml', 'utf8');
  const urls = (sm.match(/<url>/g) || []).length;
  const dated = (sm.match(/<lastmod>\d{4}-\d{2}-\d{2}T/g) || []).length;
  urls > 0 && urls === dated
    ? ok(`sitemap: all ${urls} URLs have <lastmod>`)
    : fail(`sitemap: ${dated} of ${urls} URLs have <lastmod>`);
}

// Every page must be reachable from every other page (internal linking).
for (const f of ['dist/index.html', 'dist/about.html', 'dist/now/index.html', 'dist/projects/index.html', 'dist/writing/index.html', 'dist/reviews/index.html']) {
  const page = readFileSync(f, 'utf8');
  const linked = ['href="/"', 'href="/about"', 'href="/now/"', 'href="/projects/"', 'href="/writing/"', 'href="/reviews/"'].every((h) => page.includes(h));
  linked ? ok(`nav links: ${f}`) : fail(`nav links incomplete: ${f}`);
}

/*
 * Every article must be crawlable, canonical, in the sitemap, and reachable
 * from the /writing/ index.
 *
 * The last one is the point. A sibling project shipped 33 pages that were in
 * sitemap.xml, returned 200 and had clean canonicals, and Google left them at
 * "URL is unknown to Google" for NINE WEEKS because nothing linked them. One
 * inbound internal link fixed it within hours. Sitemap membership is not
 * discovery, so this asserts the link, not just the sitemap entry.
 */
const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');

const articles = readdirSync('dist/writing', { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name);

if (articles.length === 0) fail('no articles built under dist/writing');

const writingIndex = readFileSync('dist/writing/index.html', 'utf8');

for (const slug of articles) {
  const page = readFileSync(`dist/writing/${slug}/index.html`, 'utf8');
  const url = `${SITE}/writing/${slug}/`;

  page.includes(`rel="canonical" href="${url}"`)
    ? ok(`/writing/${slug}/ canonical`)
    : fail(`/writing/${slug}/ canonical wrong — expected ${url}`);

  (page.match(/name="description"/g) || []).length === 1
    ? ok(`/writing/${slug}/ exactly one meta description`)
    : fail(`/writing/${slug}/ must have exactly one meta description`);

  page.includes('"BlogPosting"')
    ? ok(`/writing/${slug}/ BlogPosting schema`)
    : fail(`/writing/${slug}/ missing BlogPosting JSON-LD`);

  // The post's JSON-LD must parse, and the BlogPosting must carry an author
  // with a name, a date pair and an image (Google's Article fields).
  {
    const m = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    let post;
    try { post = (JSON.parse(m?.[1] ?? '')['@graph'] || []).find((n) => n['@type'] === 'BlogPosting'); } catch (e) { post = null; }
    post?.author?.name && post?.datePublished && post?.dateModified && post?.image?.url
      ? ok(`/writing/${slug}/ BlogPosting parses with author, dates and image`)
      : fail(`/writing/${slug}/ BlogPosting JSON-LD missing author/dates/image or does not parse`);
    post?.author?.url === `${SITE}/about` && post?.publisher?.['@id'] === 'https://lomeyo.com/#organization' && post?.publisher?.name
      ? ok(`/writing/${slug}/ byline schema: author url /about, publisher Lomeyo`)
      : fail(`/writing/${slug}/ BlogPosting author.url must be ${SITE}/about and publisher Lomeyo, LLC`);
  }

  // Social card: the post's own image must exist and be the one advertised.
  existsSync(`dist/og/writing/${slug}.png`) && page.includes(`content="${SITE}/og/writing/${slug}.png"`)
    ? ok(`/writing/${slug}/ has its own og:image`)
    : fail(`/writing/${slug}/ og card missing — run node scripts/og-images.mjs`);
  page.includes('property="og:type" content="article"') && page.includes('property="article:published_time"')
    ? ok(`/writing/${slug}/ og:type article + published_time`)
    : fail(`/writing/${slug}/ is not marked up as an article for social cards`);
  page.includes('href="/about" rel="author"')
    ? ok(`/writing/${slug}/ visible author link to /about`)
    : fail(`/writing/${slug}/ byline must link /about with rel=author`);

  sitemap.includes(url)
    ? ok(`/writing/${slug}/ in sitemap`)
    : fail(`/writing/${slug}/ missing from sitemap`);

  writingIndex.includes(`href="/writing/${slug}/"`)
    ? ok(`/writing/${slug}/ linked from the writing index`)
    : fail(`/writing/${slug}/ is orphaned — nothing links to it`);

  // The homepage is the page Google actually crawls. A post reachable only
  // through /writing/ sat at "URL is unknown to Google" for weeks while the
  // homepage was indexed, so every post must be one hop from it.
  html.includes(`href="/writing/${slug}/"`)
    ? ok(`/writing/${slug}/ linked from the homepage`)
    : fail(`/writing/${slug}/ not linked from the homepage — it is two hops from the only crawled page`);
}

// Snippet budget on every built page. Google cuts a <title> at about 60
// characters and a description at about 155; past that the part people read
// is chosen for you. The brand suffix is dropped because Google appends it.
{
  const pages = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.html')) pages.push(p);
    }
  };
  walk('dist');
  const decode = (t) => t.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
  for (const p of pages) {
    const page = readFileSync(p, 'utf8');
    const t = decode(page.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
    const d = decode(page.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
    t.length > 0 && t.length <= 60 ? ok(`${p} title ${t.length} chars`) : fail(`${p} title is ${t.length} chars: ${t}`);
    d.length > 0 && d.length <= 155 ? ok(`${p} description ${d.length} chars`) : fail(`${p} description is ${d.length} chars`);
  }
}

// RSS feed: must parse as XML-ish, list every post, and be advertised in <head>.
{
  const f = 'dist/writing/rss.xml';
  if (!existsSync(f)) {
    fail('dist/writing/rss.xml missing');
  } else {
    const rss = readFileSync(f, 'utf8');
    const missing = articles.filter((slug) => !rss.includes(`<link>${SITE}/writing/${slug}/</link>`));
    missing.length === 0 ? ok(`RSS lists all ${articles.length} posts`) : fail(`RSS missing: ${missing.join(', ')}`);
    rss.includes('<content:encoded><![CDATA[') ? ok('RSS carries full post text') : fail('RSS has no content:encoded');
  }
  html.includes('type="application/rss+xml"') ? ok('RSS advertised in <head>') : fail('no <link rel="alternate"> for the RSS feed');
}

// llms.txt is generated from the same data as the pages. It must list every
// post and every page, or AI tools reading it never learn the post exists.
{
  const llms = existsSync('dist/llms.txt') ? readFileSync('dist/llms.txt', 'utf8') : '';
  const want = ['/', '/about', '/projects/', '/now/', '/writing/', '/reviews/', ...articles.map((a) => `/writing/${a}/`)];
  const missing = want.filter((p) => !llms.includes(`(${SITE}${p})`));
  missing.length === 0 ? ok(`llms.txt lists all ${want.length} pages and posts`) : fail(`llms.txt missing: ${missing.join(', ')}`);
}

/*
 * Reviews (context lomeyo/seo-network.md, "Reviews on zakirhossen.com",
 * Zakir 2026-12-18).
 *
 * - A draft is not built, not in the sitemap, not on /reviews/ and not in
 *   llms.txt. Claude publishes a review when this check passes and the facts
 *   match their sources (Zakir, 2026-12-19: "always publish ... take the
 *   decision on behalf of me").
 * - Own product: first line "I built this", Article JSON-LD only, no Review
 *   node and no rating anywhere.
 * - Third-party tool: Review JSON-LD with itemReviewed = SoftwareApplication
 *   when rated; unrated → Article about the SoftwareApplication.
 * - Every review shows the disclosure line and the review policy block, and
 *   links at most one sibling Lomeyo site inside the article.
 */
{
  existsSync('dist/reviews/index.html') ? ok('/reviews/ built') : fail('dist/reviews/index.html missing');
  const index = existsSync('dist/reviews/index.html') ? readFileSync('dist/reviews/index.html', 'utf8') : '';
  const llms = existsSync('dist/llms.txt') ? readFileSync('dist/llms.txt', 'utf8') : '';
  sitemap.includes(`<loc>${SITE}/reviews/</loc>`) ? ok('/reviews/ in sitemap') : fail('/reviews/ not in sitemap');
  index.includes(`rel="canonical" href="${SITE}/reviews/"`) ? ok('/reviews/ canonical') : fail('/reviews/ canonical wrong');
  index.includes('data-review-policy') ? ok('/reviews/ shows the review policy (disclosure)') : fail('/reviews/ lost the review policy block');
  html.includes('href="/reviews/"') ? ok('homepage links /reviews/') : fail('homepage does not link /reviews/');

  const field = (src, name) => src.match(new RegExp(`^${name}:\\s*(\\S+)`, 'm'))?.[1];
  const sources = (existsSync('src/content/reviews') ? readdirSync('src/content/reviews') : [])
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const src = readFileSync(`src/content/reviews/${f}`, 'utf8');
      const rating = field(src, 'rating');
      return { slug: f.replace(/\.md$/, ''), draft: field(src, 'draft') === 'true', kind: field(src, 'kind'), rating: rating === undefined ? undefined : Number(rating) };
    });
  const built = existsSync('dist/reviews')
    ? readdirSync('dist/reviews', { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
    : [];

  const published = sources.filter((r) => !r.draft);
  if (published.length === 0) {
    index.includes('data-reviews-empty') || index.includes('href="/writing/')
      ? ok('/reviews/ has an empty state or lists tool-review posts')
      : fail('/reviews/ has nothing to show and no empty state');
  }

  for (const r of sources.filter((x) => x.draft)) {
    const path = `/reviews/${r.slug}/`;
    const leaks = [
      built.includes(r.slug) && 'built',
      sitemap.includes(`${SITE}${path}`) && 'sitemap',
      index.includes(path) && '/reviews/ index',
      llms.includes(path) && 'llms.txt',
    ].filter(Boolean);
    leaks.length === 0 ? ok(`draft ${r.slug} stays private`) : fail(`draft ${r.slug} leaked into: ${leaks.join(', ')}`);
  }

  for (const r of published) {
    const path = `/reviews/${r.slug}/`;
    const file = `dist/reviews/${r.slug}/index.html`;
    if (!existsSync(file)) { fail(`${path} not built`); continue; }
    const page = readFileSync(file, 'utf8');
    page.includes(`rel="canonical" href="${SITE}${path}"`) ? ok(`${path} canonical`) : fail(`${path} canonical wrong`);
    sitemap.includes(`<loc>${SITE}${path}</loc>`) ? ok(`${path} in sitemap`) : fail(`${path} not in sitemap`);
    index.includes(`href="${path}"`) ? ok(`${path} linked from /reviews/`) : fail(`${path} is orphaned — /reviews/ does not link it`);
    llms.includes(`(${SITE}${path})`) ? ok(`${path} in llms.txt`) : fail(`${path} missing from llms.txt`);
    page.includes('data-review-policy') ? ok(`${path} shows the review policy`) : fail(`${path} lost the review policy block`);
    page.includes('href="/about" rel="author"') ? ok(`${path} byline links /about`) : fail(`${path} byline must link /about`);

    const ld = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '';
    let graph = [];
    try { graph = JSON.parse(ld)['@graph'] ?? []; } catch (e) { fail(`${path} JSON-LD does not parse: ${e.message}`); }
    const article = page.match(/<article>([\s\S]*?)<\/article>/)?.[1] ?? '';
    const firstLine = (article.split('</header>')[1] ?? '').match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, '').trim() ?? '';

    if (r.kind === 'own') {
      firstLine.startsWith('I built this')
        ? ok(`${path} (own) first line says "I built this"`)
        : fail(`${path} (own) first line must start with "I built this", got: ${firstLine.slice(0, 40)}`);
      const art = graph.find((n) => n['@type'] === 'Article');
      art?.author?.url === `${SITE}/about` && art?.publisher?.['@id'] === 'https://lomeyo.com/#organization'
        ? ok(`${path} (own) Article with author /about and publisher Lomeyo`)
        : fail(`${path} (own) needs an Article with author url /about and publisher Lomeyo`);
      !graph.some((n) => n['@type'] === 'Review') && !/reviewRating|aggregateRating/.test(ld)
        ? ok(`${path} (own) no Review node and no rating`)
        : fail(`${path} (own) must not carry Review, reviewRating or aggregateRating`);
    } else {
      // Rated → Review with reviewRating. Unrated → Article about the tool and
      // no Review node: Google requires reviewRating on every Review.
      const rated = r.rating !== undefined;
      const rev = graph.find((n) => n['@type'] === 'Review');
      const art = graph.find((n) => n['@type'] === 'Article');
      if (rated) {
        rev?.itemReviewed?.['@type'] === 'SoftwareApplication' && rev.itemReviewed.name && rev.author?.url === `${SITE}/about` && rev.reviewRating?.ratingValue === r.rating
          ? ok(`${path} (third-party, rated) Review of a SoftwareApplication with its rating`)
          : fail(`${path} (third-party, rated) needs Review with itemReviewed SoftwareApplication, author url /about and reviewRating ${r.rating}`);
      } else {
        art?.about?.['@type'] === 'SoftwareApplication' && art.about.name && art.author?.url === `${SITE}/about` && !rev && !/reviewRating|aggregateRating/.test(ld)
          ? ok(`${path} (third-party, unrated) Article about a SoftwareApplication, no Review node`)
          : fail(`${path} (third-party, unrated) needs an Article about a SoftwareApplication, author url /about, and no Review or rating`);
      }
      page.includes('data-disclosure="third-party"') ? ok(`${path} (third-party) disclosure shown`) : fail(`${path} (third-party) missing its disclosure line`);
    }

    const sibling = (article.match(/href="https:\/\/(?:www\.)?(?:jugglehire|schedulenchill|lomeyo|lomeyolabs|agencycalm|remotecalm)\.com[^"]*"/g) || []).length;
    sibling <= 1 ? ok(`${path} ${sibling} cross-site link(s)`) : fail(`${path} has ${sibling} cross-site links, max 1`);
    // A paid link must say so: rel="sponsored" on every link the page marks as one.
    /\(sponsored link\)/.test(page) && !/rel="sponsored/.test(page)
      ? fail(`${path} shows a sponsored link without rel="sponsored"`)
      : ok(`${path} sponsored links (if any) carry rel="sponsored"`);
  }
}

// No page on the site may claim an aggregate rating: we cannot prove one.
{
  const hits = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (p.endsWith('.html') && readFileSync(p, 'utf8').includes('aggregateRating')) hits.push(p);
    }
  };
  walk('dist');
  hits.length === 0 ? ok('no aggregateRating anywhere') : fail(`aggregateRating in: ${hits.join(', ')}`);
}

// Every post links every other post ("More writing"), so a crawler that lands
// on any one of them can reach the rest in one hop.
for (const slug of articles) {
  const page = readFileSync(`dist/writing/${slug}/index.html`, 'utf8');
  const missing = articles.filter((o) => o !== slug && !page.includes(`href="/writing/${o}/"`));
  missing.length === 0
    ? ok(`/writing/${slug}/ links all ${articles.length - 1} other posts`)
    : fail(`/writing/${slug}/ does not link: ${missing.join(', ')}`);
}

// Cross-site rule (2026-10-01): at most ONE link per post to a sibling
// Lomeyo property, and only in the post body. More reads as a link scheme.
for (const slug of articles) {
  const page = readFileSync(`dist/writing/${slug}/index.html`, 'utf8');
  const body = page.match(/<article>([\s\S]*?)<\/article>/)?.[1] ?? '';
  const n = (body.match(/href="https:\/\/(?:www\.)?(?:jugglehire|schedulenchill|lomeyo|lomeyolabs)\.com[^"]*"/g) || []).length;
  n <= 1 ? ok(`/writing/${slug}/ ${n} cross-site link(s)`) : fail(`/writing/${slug}/ has ${n} cross-site links, max 1`);
}

// ShipTell shut down on 2026-11-19 and shiptell.com no longer resolves. No
// built file may link to it or name it in structured data. A post may still
// mention ShipTell by name in the past tense.
{
  const hits = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (/\.(html|xml|txt|json)$/.test(p) && /shiptell\.com/i.test(readFileSync(p, 'utf8'))) hits.push(p);
    }
  };
  walk('dist');
  hits.length === 0 ? ok('no shiptell.com in dist/') : fail(`shiptell.com still in: ${hits.join(', ')}`);
}

// Only the 404 page may carry noindex. One stray robots meta on a real page
// removes it from Google with no error anywhere.
{
  const stray = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (p.endsWith('.html') && p !== 'dist/404.html' && /<meta name="robots" content="[^"]*noindex/.test(readFileSync(p, 'utf8'))) stray.push(p);
    }
  };
  walk('dist');
  stray.length === 0 ? ok('noindex only on 404') : fail(`noindex on real pages: ${stray.join(', ')}`);
}

// No broken internal links. Every site-relative href on every built page must
// resolve to a file in dist/. A typo in a Markdown link is otherwise invisible
// until someone clicks it.
{
  const files = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      e.isDirectory() ? walk(p) : files.push(p);
    }
  };
  walk('dist');
  const exists = (href) => {
    const path = href.split(/[?#]/)[0];
    if (existsSync(`dist${path}.html`)) return true; // file pages, e.g. /about
    return existsSync(`dist${path}`) && (statSync(`dist${path}`).isFile() || existsSync(`dist${path}/index.html`));
  };
  const broken = [];
  let checked = 0;
  for (const f of files.filter((x) => x.endsWith('.html'))) {
    for (const [, href] of readFileSync(f, 'utf8').matchAll(/href="(\/[^"]*)"/g)) {
      if (href.startsWith('//')) continue;
      checked++;
      if (!exists(href)) broken.push(`${f} -> ${href}`);
    }
  }
  broken.length === 0 ? ok(`internal links: ${checked} checked, 0 broken`) : fail(`broken internal links:\n  ${broken.join('\n  ')}`);
}

// IndexNow key file must ship, or every submission fails verification (403).
const keyFiles = readdirSync('dist').filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
keyFiles.length === 1 ? ok(`IndexNow key file: ${keyFiles[0]}`) : fail(`expected 1 IndexNow key file in dist/, found ${keyFiles.length}`);

// Host redirects (functions/_middleware.js). Every secondary host, including
// the devzakir.pages.dev production alias, must 301 to the canonical origin
// with path and query kept; the canonical host and per-deploy preview hosts
// must pass through. A second host serving 200 is a full duplicate of the site.
{
  const { onRequest } = await import('./functions/_middleware.js');
  const origin = new URL(SITE);
  const passed = new Response('page', { status: 200 });
  const run = (url) => onRequest({ request: new Request(url), next: async () => passed });
  for (const host of ['www.zakirhossen.com', 'devzakir.com', 'devzakir.pages.dev']) {
    const res = await run(`https://${host}/writing/laravel-mcp/?a=1`);
    const want = `${origin.origin}/writing/laravel-mcp/?a=1`;
    res.status === 301 && res.headers.get('location') === want
      ? ok(`${host} 301s to ${want}`)
      : fail(`${host} must 301 to ${want}, got ${res.status} ${res.headers.get('location')}`);
  }
  for (const host of [origin.host, 'a1b2c3d4.devzakir.pages.dev']) {
    const res = await run(`https://${host}/writing/`);
    res.status === 200 ? ok(`${host} serves the page`) : fail(`${host} must serve the page, got ${res.status}`);
  }

  // /sitemap.xml is the first URL most crawlers and SEO tools try. The real
  // file is /sitemap-index.xml, so the old path must 301 there, in one hop
  // even from a secondary host, and the target must exist in the build.
  for (const [from, want] of [
    [`${origin.origin}/sitemap.xml`, `${origin.origin}/sitemap-index.xml`],
    ['https://devzakir.com/sitemap.xml', `${origin.origin}/sitemap-index.xml`],
  ]) {
    const res = await run(from);
    res.status === 301 && res.headers.get('location') === want
      ? ok(`${from} 301s to ${want}`)
      : fail(`${from} must 301 to ${want}, got ${res.status} ${res.headers.get('location')}`);
  }
  existsSync('dist/sitemap.xml')
    ? fail('dist/sitemap.xml exists — the middleware redirect hides it, so it can never be read; remove it')
    : ok('no dist/sitemap.xml; /sitemap.xml is the redirect only');
  {
    const res = await run(`${origin.origin}/sitemap-index.xml`);
    res.status === 200 ? ok('/sitemap-index.xml is served, not redirected') : fail(`/sitemap-index.xml must be served, got ${res.status}`);
  }
}

if (process.exitCode) { console.error('\nCHECK FAILED'); } else { console.log('\nCHECK PASSED'); }
