import { CONTACT_ME_DATA, MENTORSHIP_DATA } from '@/data';
import {
  MentorshipReviewCard,
  MentorshipStats,
  TrackedAnchor
} from '@/shared/components';
import { GTM_EVENTS } from '@/shared/constants';
import type { Mentorship, MentorshipReview } from '@/shared/types/mentorship';

const TITLE_ID = 'mentorship-title';

interface MentorshipSectionProps {
  mentorship: Mentorship;
}

export function MentorshipSection({ mentorship }: MentorshipSectionProps) {
  return (
    <section
      aria-labelledby={TITLE_ID}
      id={MENTORSHIP_DATA.sectionId}
      className="mt-20 flex flex-col items-center gap-8 scroll-mt-[120px]"
    >
      <div className="text-center">
        <h4 id={TITLE_ID} className="text-2xl font-bold font-title">
          {MENTORSHIP_DATA.title}
        </h4>
        <p className="mt-4 text-lg">{MENTORSHIP_DATA.description}</p>
      </div>

      <MentorshipStats mentorship={mentorship} />

      <div className="w-full columns-2 gap-4 max-md:columns-1">
        {mentorship.reviews.map((review: MentorshipReview) => (
          <MentorshipReviewCard
            key={review.id}
            review={review}
            id={`review-${review.id}`}
            className="mb-4 break-inside-avoid"
          />
        ))}
      </div>

      <TrackedAnchor
        target="_blank"
        rel="noopener noreferrer"
        href={CONTACT_ME_DATA.mentorCalendar}
        trackingPayload={GTM_EVENTS.ADP_CALENDAR}
        className="border-b border-orange-500 px-5 pb-1 duration-200 hover:px-8"
      >
        {MENTORSHIP_DATA.bookSessionLabel}
      </TrackedAnchor>
    </section>
  );
}
