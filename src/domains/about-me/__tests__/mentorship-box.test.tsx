import { render, screen } from '@testing-library/react';

import type { Mentorship, MentorshipReview } from '@/shared/types/mentorship';

import { MentorshipBox } from '../components/mentorship-box';

jest.mock('@next/third-parties/google', () => ({ sendGTMEvent: jest.fn() }));

function createReview(id: string, rating: number): MentorshipReview {
  return {
    id,
    rating,
    tags: [],
    title: '',
    text: id,
    date: '',
    fullName: id,
    imageURL: null
  };
}

const mentorship: Mentorship = {
  topTags: ['Clear'],
  reviewsCount: 5,
  averageRating: 4.258,
  reviews: [
    createReview('first', 5),
    createReview('lower', 4),
    createReview('second', 5),
    createReview('third', 5),
    createReview('fourth', 5)
  ]
};

describe('<MentorshipBox />', () => {
  it('features the three latest top-rated reviews', () => {
    render(<MentorshipBox mentorship={mentorship} />);
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.queryByText('lower')).not.toBeInTheDocument();
    expect(screen.queryByText('fourth')).not.toBeInTheDocument();
  });

  it('shows the rounded average and the review count', () => {
    render(<MentorshipBox mentorship={mentorship} />);
    expect(screen.getByText(/^4\.3/)).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('links to the full list', () => {
    render(<MentorshipBox mentorship={mentorship} />);
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      '/recommendations#mentorship'
    );
  });
});
