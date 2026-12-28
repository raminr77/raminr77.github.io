import { compareDesc } from 'date-fns';

import { ROUTES } from '@/shared/constants';
import type { PostFilters, PostMetadata } from '@/shared/types/post';

export function postSorter(first: PostMetadata, second: PostMetadata) {
  return compareDesc(new Date(first.date), new Date(second.date));
}

export function filterPostsByKey(
  postItem: PostMetadata,
  filter: PostFilters | null = null
) {
  if (!filter) {
    return true;
  }

  if (filter.tag) {
    return postItem.tags.some((tag) => tag.toLowerCase() === filter.tag!.toLowerCase());
  }

  return postItem.category.toLowerCase() === filter.category?.toLowerCase();
}

export function readingTime(text: string) {
  const wpm = 300;
  const words: number = text.trim().split(/\s+/).length;
  return Math.ceil(words / wpm);
}

export function generatePostUrl(postId: number): string {
  return `${ROUTES.POSTS}/${postId}`;
}

export function generateFilteredPostUrl(filters: { tag?: string; category?: string }) {
  if (!filters.tag && !filters.category) {
    return ROUTES.POSTS;
  }

  const params = new URLSearchParams();
  if (filters.tag) params.set('tag', filters.tag);
  if (filters.category) params.set('category', filters.category);

  const query = params.toString();
  return query ? `${ROUTES.POSTS}?${query}` : ROUTES.POSTS;
}

export function searchPosts(postItem: PostMetadata, searchValue: string | null) {
  if (!searchValue) {
    return true;
  }

  const lowerSearchValue = searchValue.toLowerCase();
  return (
    postItem.title.toLowerCase().includes(lowerSearchValue) ||
    postItem.description.toLowerCase().includes(lowerSearchValue) ||
    postItem.tags.some((tag) => tag.toLowerCase().includes(lowerSearchValue)) ||
    postItem.category.toLowerCase().includes(lowerSearchValue)
  );
}
