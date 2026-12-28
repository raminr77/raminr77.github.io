import type { Mentorship, MentorshipReview } from '@/shared/types/mentorship';

const ADPLIST_API = 'https://api.adplist.org/users';
const REVIEWS_URL = `${ADPLIST_API}/review?slug=ramin-rezaei&type=mentor&target=for&limit=200`;
const STATISTICS_URL = `${ADPLIST_API}/statistics?slug=ramin-rezaei&type=mentor`;

const REQUEST_TIMEOUT_MS = 8000;
const TOP_TAGS_COUNT = 5;

interface AdplistResponse<Data> {
  data: Data;
}

interface AdplistReview {
  rating: number;
  review: string;
  status: string;
  createdOn: number;
  reviewedBy: string;
  tags: string[] | null;
  reviewedByUser: {
    name: string;
    title: string | null;
    image: string | null;
  };
}

interface AdplistReviews {
  reviews: AdplistReview[];
}

interface AdplistStatistics {
  reviews: {
    reviewsCount: number;
    averageRating: number;
  };
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC'
});

async function fetchAdplist<Data>(url: string): Promise<Data> {
  const rawResponse = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });

  if (!rawResponse.ok) {
    throw new Error(`ADPList responded with ${rawResponse.status} for ${url}`);
  }

  const { data } = (await rawResponse.json()) as AdplistResponse<Data>;
  return data;
}

function toMentorshipReview({
  tags,
  rating,
  review,
  createdOn,
  reviewedBy,
  reviewedByUser
}: AdplistReview): MentorshipReview {
  return {
    rating,
    tags: tags ?? [],
    text: review.trim(),
    id: `${reviewedBy}-${createdOn}`,
    date: dateFormatter.format(createdOn),
    fullName: reviewedByUser.name.trim(),
    imageURL: reviewedByUser.image || null,
    title: reviewedByUser.title?.trim() ?? ''
  };
}

function getTopTags(reviews: ReadonlyArray<MentorshipReview>): string[] {
  const countByTag = new Map<string, number>();
  for (const tag of reviews.flatMap(({ tags }) => tags)) {
    countByTag.set(tag, (countByTag.get(tag) ?? 0) + 1);
  }

  return Array.from(countByTag)
    .sort(([, firstCount], [, secondCount]) => secondCount - firstCount)
    .slice(0, TOP_TAGS_COUNT)
    .map(([tag]) => tag);
}

export async function fetchMentorship(): Promise<Mentorship> {
  const [{ reviews: rawReviews }, { reviews: statistics }] = await Promise.all([
    fetchAdplist<AdplistReviews>(REVIEWS_URL),
    fetchAdplist<AdplistStatistics>(STATISTICS_URL)
  ]);

  const reviews = rawReviews
    .filter(({ status, review }) => status === 'active' && !!review?.trim())
    .sort((first, second) => second.createdOn - first.createdOn)
    .map(toMentorshipReview);

  // Never let an empty answer wipe the reviews that are already stored.
  if (reviews.length === 0) throw new Error('ADPList returned no reviews');

  return {
    reviews,
    topTags: getTopTags(reviews),
    reviewsCount: statistics.reviewsCount,
    averageRating: statistics.averageRating
  };
}
