import { fetchMentorship } from './fetch-mentorship';

const baseReview = {
  rating: 5,
  status: 'active',
  review: ' Great session ',
  createdOn: Date.UTC(2026, 0, 14),
  reviewedBy: 'user-1',
  tags: ['Clear'],
  reviewedByUser: { name: ' Jane Doe ', title: 'Engineer', image: '' }
};

function mockAdplist(reviews: unknown[]): void {
  global.fetch = jest.fn((url: string) =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({
          data: url.includes('/statistics')
            ? { reviews: { reviewsCount: 31, averageRating: 4.26 } }
            : { reviews }
        })
    })
  ) as jest.Mock;
}

describe('fetchMentorship', () => {
  beforeEach(() => {
    AbortSignal.timeout = jest.fn(() => new AbortController().signal);
  });

  it('maps an ADPList review and the statistics', async () => {
    mockAdplist([baseReview]);

    expect(await fetchMentorship()).toEqual({
      reviewsCount: 31,
      averageRating: 4.26,
      topTags: ['Clear'],
      reviews: [
        {
          rating: 5,
          imageURL: null,
          tags: ['Clear'],
          title: 'Engineer',
          fullName: 'Jane Doe',
          text: 'Great session',
          date: 'January 14, 2026',
          id: `user-1-${baseReview.createdOn}`
        }
      ]
    });
  });

  it('drops inactive and empty reviews and sorts the newest first', async () => {
    mockAdplist([
      { ...baseReview, reviewedBy: 'older', createdOn: 1 },
      { ...baseReview, reviewedBy: 'hidden', status: 'inactive' },
      { ...baseReview, reviewedBy: 'empty', review: '  ' },
      { ...baseReview, reviewedBy: 'newer', createdOn: 2 }
    ]);

    const mentorship = await fetchMentorship();
    expect(mentorship.reviews.map(({ id }) => id)).toEqual(['newer-2', 'older-1']);
  });

  it('ranks the most used tags first and handles missing tags', async () => {
    mockAdplist([
      { ...baseReview, tags: ['Clear', 'Honest'] },
      { ...baseReview, tags: ['Honest'] },
      { ...baseReview, tags: null }
    ]);

    expect((await fetchMentorship()).topTags).toEqual(['Honest', 'Clear']);
  });

  it('rejects an empty list so stored reviews are never wiped', async () => {
    mockAdplist([]);
    await expect(fetchMentorship()).rejects.toThrow('no reviews');
  });

  it('rejects when ADPList responds with an error', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 503 });
    await expect(fetchMentorship()).rejects.toThrow('503');
  });
});
