import { MENTORSHIP_DATA } from '@/data';
import { MentorshipReviewCard, MentorshipStats, TrackedLink } from '@/shared/components';
import { GTM_EVENTS, ROUTES } from '@/shared/constants';
import type { Mentorship, MentorshipReview } from '@/shared/types/mentorship';

const FEATURED_RATING = 5;
const FEATURED_REVIEWS_COUNT = 3;

interface MentorshipBoxProps {
  mentorship: Mentorship;
}

export function MentorshipBox({ mentorship }: MentorshipBoxProps) {
  const featuredReviews = mentorship.reviews
    .filter(({ rating }) => rating === FEATURED_RATING)
    .slice(0, FEATURED_REVIEWS_COUNT);

  return (
    <section className="my-5 flex w-full flex-col items-center gap-6">
      <p className="w-full">{MENTORSHIP_DATA.aboutMeDescription}</p>

      <MentorshipStats mentorship={mentorship} />

      <div className="grid w-full grid-cols-3 gap-4 max-lg:grid-cols-1">
        {featuredReviews.map((review: MentorshipReview) => (
          <MentorshipReviewCard key={review.id} review={review} isExcerpt />
        ))}
      </div>

      <TrackedLink
        style={{ textDecoration: 'none' }}
        trackingPayload={GTM_EVENTS.CHECK_MENTORSHIP('See All Action')}
        href={`${ROUTES.RECOMMENDATIONS}#${MENTORSHIP_DATA.sectionId}`}
        className="border-b border-orange-500 px-5 pb-1 duration-200 hover:px-8"
      >
        {MENTORSHIP_DATA.seeAllLabel}
      </TrackedLink>
    </section>
  );
}
