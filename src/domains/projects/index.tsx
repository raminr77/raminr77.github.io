import type { Metadata } from 'next';

import { clsx } from 'clsx';

import { PROJECTS_DATA, type ProjectItem } from '@/data';
import { ContentContainer } from '@/layout/components';
import { PAGE_SIZE, PageHeader, Pagination } from '@/shared/components';
import { ROUTES } from '@/shared/constants';
import { animator } from '@/shared/helpers';
import { getPageCanonical, resolvePage } from '@/shared/helpers/pagination';
import { type RawSearchParams, firstSearchParam } from '@/shared/helpers/search-params';
import { getStaggerDelay } from '@/shared/helpers/stagger-delay';

import { ProjectCard, ProjectsFooter } from './components';

// Sorted by id descending so the highest id (most recently added) appears first
const SORTED_PROJECTS = [...PROJECTS_DATA.items].sort((a, b) => b.id - a.id);

interface ProjectsPageProps {
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata({
  searchParams
}: ProjectsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const { page } = resolvePage(
    firstSearchParam(params.page),
    SORTED_PROJECTS.length,
    PAGE_SIZE
  );

  return {
    title: 'Projects',
    description:
      'Projects built by Ramin Rezaei, from web platforms and PWAs to an AI drone system and small developer tools.',
    alternates: { canonical: getPageCanonical(ROUTES.PROJECTS, page) }
  };
}

export async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const { page, totalPages } = resolvePage(
    firstSearchParam(params.page),
    SORTED_PROJECTS.length,
    PAGE_SIZE
  );
  const projects = SORTED_PROJECTS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <ContentContainer>
      <PageHeader title={PROJECTS_DATA.title} description={PROJECTS_DATA.description} />

      <div className="mt-8 grid grid-cols-3 gap-4 overflow-hidden max-lg:grid-cols-2 max-md:grid-cols-1">
        {projects.map((item: ProjectItem, index: number) => (
          <ProjectCard
            key={item.id}
            data={item}
            animationDelay={getStaggerDelay(index)}
          />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} basePath={ROUTES.PROJECTS} />

      <div
        className={clsx(
          'mt-10 flex flex-col items-center justify-center gap-3 pt-4',
          animator({ name: 'fadeIn' })
        )}
      >
        <ProjectsFooter />
      </div>
    </ContentContainer>
  );
}
