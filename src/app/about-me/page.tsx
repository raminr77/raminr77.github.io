import type { Metadata } from 'next';

import { PERSONAL_DATA } from '@/data';
import { AboutMePage } from '@/domains/about-me';
import { ROUTES } from '@/shared/constants';

export const metadata: Metadata = {
  title: {
    absolute: `About ${PERSONAL_DATA.fullName}`
  },
  description:
    'Who Ramin Rezaei is: a senior software engineer in Sweden with 8+ years of experience at Digikala, Boozt, and Sinch, plus skills and recommendations.',
  alternates: { canonical: ROUTES.ABOUT_ME }
};

export default AboutMePage;
