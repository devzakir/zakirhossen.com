import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * The writing collection.
 *
 * Every post carries the keyword it was written for. That is not decoration —
 * the whole point of this section is that each post exists because the data
 * said it could rank, and the next person to touch a post should be able to see
 * the number that justified it without digging through a context file.
 *
 * Sources: Keywords Everywhere (volume) and DataForSEO (difficulty + SERP),
 * pulled 2026-09-08. Re-check before rewriting a post — `claude code skills`
 * fell 55% in a quarter, so these numbers age fast.
 */
const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.md' }),
  schema: z.object({
    /** The on-page H1. Can be long; it is not what Google shows. */
    title: z.string(),
    /**
     * The <title> tag, when `title` is over 60 characters. Google cuts titles
     * at about 60 and appends the site name itself, so no "— Zakir Hossen".
     */
    metaTitle: z.string().max(60).optional(),
    /** Meta description. 155 characters is where Google starts cutting. */
    description: z.string().max(155),
    /** Publication date. Drives sort order and the Article JSON-LD. */
    date: z.coerce.date(),
    /** Set when a post is materially revised, not for typo fixes. */
    updated: z.coerce.date().optional(),
    /** The primary search term this post targets. */
    keyword: z.string(),
    /** Monthly US search volume for `keyword` when the post was planned. */
    volume: z.number(),
    /** DataForSEO keyword difficulty, 0–100, when the post was planned. */
    difficulty: z.number(),
    tags: z.array(z.string()).default([]),
    /**
     * Real Q&A shown on the page under "Questions". The same list becomes
     * FAQPage JSON-LD, so the markup always matches what a reader sees.
     */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    /** Hide from the index and the sitemap without deleting the file. */
    draft: z.boolean().default(false),
  }),
});

/**
 * The reviews collection (/reviews/). Rules from context lomeyo/seo-network.md,
 * "Reviews on zakirhossen.com", decided by Zakir 2026-12-18:
 *
 * - kind `own`: a product Zakir built. The page opens with "I built this",
 *   the JSON-LD is an Article only, and there is never a star rating: Google
 *   ignores self-serving review stars, and a maker cannot rate his own work.
 * - kind `third-party`: a tool he really used. Rated → `Review` JSON-LD with
 *   `itemReviewed` = SoftwareApplication; unrated → Article about it (Google
 *   requires reviewRating on a Review). It must say how he got the tool.
 * - Affiliate links only with a visible disclosure and rel="sponsored".
 * - Every new review starts as `draft: true`. Claude publishes it once the
 *   facts match their sources and check.mjs passes (Zakir, 2026-12-19: "always
 *   publish ... take the decision on behalf of me"). Drafts are not built, not in the sitemap,
 *   not on the index and not in llms.txt (check.mjs asserts all four).
 */
const reviews = defineCollection({
  loader: glob({ base: './src/content/reviews', pattern: '**/*.md' }),
  schema: z
    .object({
      /** The on-page H1. */
      title: z.string(),
      /** The <title> tag when `title` is over 60 characters. */
      metaTitle: z.string().max(60).optional(),
      description: z.string().max(155),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      kind: z.enum(['own', 'third-party']),
      product: z.object({
        name: z.string(),
        /** Product homepage, no trailing slash. */
        url: z.string().url(),
        /** Shown on the page, e.g. "LinkedIn outreach". */
        category: z.string(),
        /** schema.org applicationCategory. */
        applicationCategory: z.string().default('BusinessApplication'),
        operatingSystem: z.string().default('Web'),
      }),
      /** The short answer, shown in the product box at the top. */
      verdict: z.string(),
      /** Third-party only: how Zakir got the tool and what he paid. */
      howIGotIt: z.string().optional(),
      /** Third-party only, 1–5. Zakir's own call; leave out until he sets it. */
      rating: z.number().min(1).max(5).optional(),
      /** True only if the page carries a paid link (rel="sponsored"). */
      affiliate: z.boolean().default(false),
      /** Search term the review is written for, if any. */
      keyword: z.string().optional(),
      /**
       * Where every claim comes from (context repo paths). Never rendered:
       * it is for the person who checks the review before it goes live.
       */
      sources: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    })
    .superRefine((d, ctx) => {
      if (d.kind === 'own' && d.rating !== undefined) {
        ctx.addIssue({ code: 'custom', path: ['rating'], message: 'own products never get a rating' });
      }
      if (d.kind === 'own' && d.affiliate) {
        ctx.addIssue({ code: 'custom', path: ['affiliate'], message: 'own products have no affiliate link' });
      }
      if (d.kind === 'third-party' && !d.howIGotIt) {
        ctx.addIssue({ code: 'custom', path: ['howIGotIt'], message: 'third-party reviews must say how the tool was bought or used' });
      }
    }),
});

export const collections = { writing, reviews };
