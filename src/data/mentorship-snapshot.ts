import type { Mentorship } from '@/shared/types/mentorship';

import snapshot from './generated/mentorship.json';

// Written by `pnpm sync:mentorship`, which also runs before every build.
// Kept out of the `@/data` barrel so client components never bundle the reviews.
export const MENTORSHIP: Mentorship = snapshot;
