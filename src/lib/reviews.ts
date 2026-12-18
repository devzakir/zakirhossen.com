import { getCollection, type CollectionEntry } from 'astro:content';
import { getPosts } from './writing';

export type Review = CollectionEntry<'reviews'>;

/** Published reviews, newest first. Drafts never leave this function. */
export async function getReviews(): Promise<Review[]> {
  return (await getCollection('reviews', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

/** Posts in /writing/ that are tool reviews. They are listed on /reviews/ too. */
export const REVIEW_TAG = 'tool review';

export interface ReviewListItem {
  title: string;
  description: string;
  href: string;
  date: Date;
  own: boolean;
}

/** Everything /reviews/ lists: the reviews collection plus tagged posts. */
export async function getReviewList(): Promise<ReviewListItem[]> {
  const reviews = (await getReviews()).map((r) => ({
    title: r.data.title,
    description: r.data.description,
    href: `/reviews/${r.id}/`,
    date: r.data.date,
    own: r.data.kind === 'own',
  }));
  const posts = (await getPosts())
    .filter((p) => p.data.tags.includes(REVIEW_TAG))
    .map((p) => ({
      title: p.data.title,
      description: p.data.description,
      href: `/writing/${p.id}/`,
      date: p.data.date,
      own: false,
    }));
  return [...reviews, ...posts].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
