import { Metadata } from 'next';

import { clsx } from 'clsx';

import {
  RECOMMENDATIONS,
  RECOMMENDATION_PAGE_DATA,
  type RecommendationItem
} from '@/data';
import { ContentContainer } from '@/layout/components';
import { PageHeader } from '@/shared/components';
import { ROUTES } from '@/shared/constants';
import { animator } from '@/shared/helpers';

import { RecommendationCard, RecommendationsFooter } from './components';

export const metadata: Metadata = {
  title: 'Recommendations',
  description:
    'What colleagues and managers say about working with Ramin Rezaei, senior software engineer.',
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

      <div className="mt-10 flex flex-col gap-6 overflow-hidden">
        {RECOMMENDATIONS.map((item: RecommendationItem) => (
          <RecommendationCard key={item.id} data={item} />
        ))}
      </div>

      <div
        className={clsx(
          'mt-10 flex flex-col items-center justify-center gap-3 pt-4',
          animator({ name: 'fadeInUp', delay: '1s' })
        )}
      >
        <RecommendationsFooter />
      </div>
    </ContentContainer>
  );
}
