import type { Metadata } from 'next';

import { clsx } from 'clsx';

import { PERSONAL_DATA } from '@/data';
import { ContentContainer } from '@/layout/components';
import { PAGE_SIZE, PageHeader, Pagination } from '@/shared/components';
import { ROUTES } from '@/shared/constants';
import { animator } from '@/shared/helpers';
import { getPageCanonical, resolvePage } from '@/shared/helpers/pagination';
import { getPosts } from '@/shared/helpers/posts/get-posts';
import { type RawSearchParams, firstSearchParam } from '@/shared/helpers/search-params';
import { getStaggerDelay } from '@/shared/helpers/stagger-delay';
import type { PostFilters, PostMetadata } from '@/shared/types/post';

import { EmptyPostBlock, PostCard, PostsCategoryFilter, PostsSearch } from './components';

interface PostListPageProps {
  searchParams: Promise<RawSearchParams>;
}

function getActiveFilters(params: RawSearchParams): PostFilters | null {
  const tag = firstSearchParam(params.tag);
  const category = firstSearchParam(params.category);
  return category || tag ? { category, tag } : null;
}

// Filtered views only rearrange posts that the main list already has, so they all
// share its canonical.
function getCanonical(params: RawSearchParams): string {
  if (getActiveFilters(params)) return ROUTES.POSTS;

  const { page } = resolvePage(
    firstSearchParam(params.page),
    getPosts().data.length,
    PAGE_SIZE
  );
  return getPageCanonical(ROUTES.POSTS, page);
}

export async function generateMetadata({
  searchParams
}: PostListPageProps): Promise<Metadata> {
  return {
    title: 'Posts',
    description:
      'Articles by Ramin Rezaei on React, Next.js, CSS, databases, algorithms, code review, and life as a software engineer.',
    alternates: { canonical: getCanonical(await searchParams) }
  };
}

export async function PostListPage({ searchParams }: PostListPageProps) {
  const params = await searchParams;
  const filters = getActiveFilters(params);

  const { data: allPosts, categories } = getPosts(filters);

  const { page, totalPages } = resolvePage(
    firstSearchParam(params.page),
    allPosts.length,
    PAGE_SIZE
  );
  const posts = allPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const paginationParams: Record<string, string> = {};
  if (filters?.category) paginationParams.category = filters.category;
  if (filters?.tag) paginationParams.tag = filters.tag;

  return (
    <ContentContainer animationName="fadeIn" className="relative">
      <PageHeader
        className="mb-4 w-11/12 max-w-screen-lg"
        title={`${PERSONAL_DATA.firstName}'s Post`}
      />

      <div
        className={clsx(
          'flex items-center justify-between flex-wrap gap-4',
          animator({ name: 'fadeIn' })
        )}
      >
        <PostsCategoryFilter activeFilters={filters} categories={categories} />
        <PostsSearch />
      </div>

      {posts.length === 0 && <EmptyPostBlock hasFilter={!!filters} />}

      <div className="mt-4 overflow-hidden grid grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-2 z-0">
        {posts.map((post: PostMetadata, index: number) => (
          <PostCard key={post.id} data={post} animationDelay={getStaggerDelay(index)} />
        ))}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        basePath={ROUTES.POSTS}
        searchParams={paginationParams}
      />
    </ContentContainer>
  );
}
