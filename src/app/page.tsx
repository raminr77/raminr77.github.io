import type { Metadata } from 'next';

import { HomePage } from '@/domains/home';
import { ROUTES } from '@/shared/constants';

export const metadata: Metadata = {
  alternates: { canonical: ROUTES.HOME }
};

export default HomePage;
