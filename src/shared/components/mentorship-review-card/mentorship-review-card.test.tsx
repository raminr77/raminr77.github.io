import { render, screen } from '@testing-library/react';

import type { MentorshipReview } from '@/shared/types/mentorship';

import { MentorshipReviewCard } from './index';

const review: MentorshipReview = {
  rating: 4,
  id: 'review-1',
  tags: ['Clear'],
  title: 'Engineer',
  imageURL: null,
  fullName: 'jane Doe',
  date: 'January 14, 2026',
  text: '<b>Great</b> session'
};

describe('<MentorshipReviewCard />', () => {
  it('shows who wrote the review, when, and the rating', () => {
    render(<MentorshipReviewCard review={review} />);
    expect(screen.getByText('jane Doe')).toBeInTheDocument();
    expect(screen.getByText('Engineer')).toBeInTheDocument();
    expect(screen.getByText('January 14, 2026')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rated 4 out of 5' })).toBeInTheDocument();
  });

  it('renders review markup as plain text', () => {
    render(<MentorshipReviewCard review={review} />);
    expect(screen.getByText('<b>Great</b> session')).toBeInTheDocument();
  });

  it('falls back to an initial when there is no photo', () => {
    render(<MentorshipReviewCard review={review} />);
    expect(screen.getByText('J')).toBeInTheDocument();
  });

  it('clamps the text and hides tags in an excerpt', () => {
    render(<MentorshipReviewCard review={review} isExcerpt />);
    expect(screen.getByText('<b>Great</b> session')).toHaveClass('line-clamp-5');
    expect(screen.queryByText('Clear')).not.toBeInTheDocument();
  });
});
