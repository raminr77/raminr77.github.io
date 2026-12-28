import type { MetadataRoute } from 'next';

import { PERSONAL_DATA } from '@/data';
import { ROUTES } from '@/shared/constants';
import { getPosts } from '@/shared/helpers/posts/get-posts';
import { generatePostUrl } from '@/shared/helpers/posts/utils';

const SITE_URL = PERSONAL_DATA.url.replace(/\/$/, '');

type ChangeFrequency =
  'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

interface StaticRoute {
  path: string;
  changeFrequency: ChangeFrequency;
  priority: number;
}

const STATIC_ROUTES: StaticRoute[] = [
  { path: ROUTES.HOME, changeFrequency: 'monthly', priority: 1 },
  { path: ROUTES.POSTS, changeFrequency: 'weekly', priority: 0.9 },
  { path: ROUTES.PROJECTS, changeFrequency: 'monthly', priority: 0.8 },
  { path: ROUTES.JOURNEY, changeFrequency: 'monthly', priority: 0.7 },
  { path: ROUTES.RECOMMENDATIONS, changeFrequency: 'monthly', priority: 0.7 },
  { path: ROUTES.LENS, changeFrequency: 'monthly', priority: 0.6 },
  { path: ROUTES.ABOUT_ME, changeFrequency: 'yearly', priority: 0.6 },
  { path: ROUTES.CONTACT_ME, changeFrequency: 'yearly', priority: 0.5 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().data;

  // No `lastModified` here: the build date changes on every deploy, and search engines
  // stop trusting the field once it stops matching real content changes.
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}${generatePostUrl(post.id)}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly',
    priority: 0.8
  }));

  return [...staticEntries, ...postEntries];
}
