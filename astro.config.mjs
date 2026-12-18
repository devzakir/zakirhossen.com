import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync, readdirSync, renameSync, rmdirSync } from 'node:fs';
import { content } from './src/data/content.ts';

/*
 * <lastmod> for every sitemap URL.
 *
 * Without it the sitemap gives Google no reason to come back to a URL, and on
 * a domain with almost no authority that is the difference between a page
 * being crawled this week or never. The dates are real change dates, never the
 * build time: a lastmod that moves on every deploy teaches Google to ignore it.
 *
 * Posts: `updated` if set, else `date`, read from the Markdown frontmatter.
 * /writing/: the newest post. /: the newest of its own date and the newest post.
 */
const datesIn = (dir) =>
  Object.fromEntries(
    (existsSync(dir) ? readdirSync(dir) : [])
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const src = readFileSync(`${dir}/${f}`, 'utf8');
        const field = (name) => src.match(new RegExp(`^${name}:\\s*(\\S+)`, 'm'))?.[1];
        if (field('draft') === 'true') return null;
        return [f.replace(/\.md$/, ''), field('updated') ?? field('date')];
      })
      .filter(Boolean),
  );
const postDates = datesIn('./src/content/writing');
// Draft reviews are skipped here, as everywhere: no page, no sitemap entry.
const reviewDates = datesIn('./src/content/reviews');
const newest = (...dates) => dates.filter(Boolean).sort().at(-1);
const newestPost = newest(...Object.values(postDates));

/*
 * Pages served WITHOUT a trailing slash.
 *
 * The site is directory-style (/now/, /writing/x/), but /about is the Person's
 * `url` on every Lomeyo site and the target of every blog byline, written as
 * https://zakirhossen.com/about (context lomeyo/seo-network.md). Built as
 * about/index.html, Cloudflare Pages would 308 /about → /about/ and every
 * byline would land on a redirect. Built as about.html, Pages serves /about
 * with a 200 and sends /about/ and /about.html to it.
 */
const FILE_PAGES = ['about'];
const filePages = {
  name: 'file-pages',
  hooks: {
    'astro:build:done': ({ dir }) => {
      for (const page of FILE_PAGES) {
        renameSync(new URL(`${page}/index.html`, dir), new URL(`${page}.html`, dir));
        rmdirSync(new URL(`${page}/`, dir));
      }
    },
  },
};

const lastmod = {
  '/': newest(content.meta.updated, newestPost),
  '/about': content.about.updated,
  '/writing/': newestPost,
  '/projects/': content.projects.updated,
  '/now/': content.now.updated,
  '/reviews/': newest(content.reviews.updated, ...Object.values(reviewDates)),
  ...Object.fromEntries(Object.entries(postDates).map(([slug, d]) => [`/writing/${slug}/`, d])),
  ...Object.fromEntries(Object.entries(reviewDates).map(([slug, d]) => [`/reviews/${slug}/`, d])),
};

export default defineConfig({
  // check.mjs reads this literal to learn the canonical origin. Keep it a
  // plain string.
  site: 'https://zakirhossen.com',
  integrations: [
    sitemap({
      serialize(item) {
        const url = new URL(item.url);
        const page = url.pathname.replace(/^\/|\/$/g, '');
        if (FILE_PAGES.includes(page)) item.url = `${url.origin}/${page}`;
        const date = lastmod[new URL(item.url).pathname];
        if (date) item.lastmod = new Date(`${date}T00:00:00Z`).toISOString();
        return item;
      },
    }),
    filePages,
  ],
  // The whole site is one ~13 KB (3.4 KB gzipped) Tailwind sheet. Shipping it
  // as a <link> costs an extra round trip that blocks the first render; inlined
  // it arrives with the HTML. Astro's default only inlines under 4 KB.
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
