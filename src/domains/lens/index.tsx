import type { Metadata } from 'next';

import { LENS_DATA, LENS_ITEMS, type LensItem } from '@/data';
import { ContentContainer } from '@/layout/components';
import { PAGE_SIZE, PageHeader, Pagination } from '@/shared/components';
import { ROUTES } from '@/shared/constants';
import { getPageCanonical, resolvePage } from '@/shared/helpers/pagination';
import { type RawSearchParams, firstSearchParam } from '@/shared/helpers/search-params';

import { LensCard, LensEmptyBlock } from './components';

// Pre-sorted at module level, static data, no need to sort on every render
const SORTED_LENS_ITEMS: LensItem[] = [...LENS_ITEMS].sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
);

// Two desktop rows, which is what fits on the first screen.
const PRIORITY_CARD_COUNT = 6;

interface LensPageProps {
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata({
  searchParams
}: LensPageProps): Promise<Metadata> {
  const params = await searchParams;
  const { page } = resolvePage(
    firstSearchParam(params.page),
    SORTED_LENS_ITEMS.length,
    PAGE_SIZE
  );

  return {
    title: LENS_DATA.title,
    description:
      'Photos and moments from the life and work of Ramin Rezaei: tech events, team days, and life in Sweden.',
    alternates: { canonical: getPageCanonical(ROUTES.LENS, page) }
  };
}

export async function LensPage({ searchParams }: LensPageProps) {
  const params = await searchParams;
  const { page, totalPages } = resolvePage(
    firstSearchParam(params.page),
    SORTED_LENS_ITEMS.length,
    PAGE_SIZE
  );
  const items = SORTED_LENS_ITEMS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <ContentContainer className="text-center">
      <PageHeader
        title={LENS_DATA.title}
        descriptionClassName="mb-10"
        description={LENS_DATA.description}
      />

      {SORTED_LENS_ITEMS.length === 0 && <LensEmptyBlock />}

      <div className="mt-4 overflow-hidden grid grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-2 z-0">
        {items.map((item: LensItem, index: number) => (
          <LensCard key={item.id} data={item} isPriority={index < PRIORITY_CARD_COUNT} />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} basePath={ROUTES.LENS} />
    </ContentContainer>
  );
}
