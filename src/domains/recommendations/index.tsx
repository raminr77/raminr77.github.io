import { Metadata } from 'next';

import { clsx } from 'clsx';

import {
  RECOMMENDATIONS,
  RECOMMENDATION_PAGE_DATA,
  type RecommendationItem
} from '@/data';
import { MENTORSHIP } from '@/data/mentorship-snapshot';
import { ContentContainer } from '@/layout/components';
import { PageHeader } from '@/shared/components';
import { ROUTES } from '@/shared/constants';
import { animator } from '@/shared/helpers';

import {
  MentorshipSection,
  RecommendationCard,
  RecommendationsFooter,
  RecommendationsNav
} from './components';

export const metadata: Metadata = {
  title: 'Recommendations',
  description:
    'What colleagues, managers, and mentees say about working with Ramin Rezaei, senior software engineer and mentor.',
  alternates: { canonical: ROUTES.RECOMMENDATIONS }
};

export function RecommendationsPage() {
  return (
    <ContentContainer>
      <PageHeader
        descriptionClassName="mt-4 text-lg"
        title={RECOMMENDATION_PAGE_DATA.title}
        description={RECOMMENDATION_PAGE_DATA.description}
      />

      <RecommendationsNav
        recommendationsCount={RECOMMENDATIONS.length}
        mentorshipReviewsCount={MENTORSHIP.reviewsCount}
      />

      <div
        id={RECOMMENDATION_PAGE_DATA.colleaguesSectionId}
        className="mt-10 flex flex-col gap-6 overflow-hidden scroll-mt-[100px]"
      >
        {RECOMMENDATIONS.map((item: RecommendationItem) => (
          <RecommendationCard key={item.id} data={item} />
        ))}
      </div>

      <MentorshipSection mentorship={MENTORSHIP} />

      <div
        className={clsx(
          'mt-10 flex flex-col items-center justify-center gap-3 pt-4',
          animator({ name: 'fadeInUp' })
        )}
      >
        <RecommendationsFooter />
      </div>
    </ContentContainer>
  );
}
