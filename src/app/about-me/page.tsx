import type { Metadata } from 'next';

import { PERSONAL_DATA } from '@/data';
import { MENTORSHIP } from '@/data/mentorship-snapshot';
import { AboutMePage } from '@/domains/about-me';
import { MentorshipBox } from '@/domains/about-me/components/mentorship-box';
import { ROUTES } from '@/shared/constants';

export const metadata: Metadata = {
  title: {
    absolute: `About ${PERSONAL_DATA.fullName}`
  },
  description:
    'Who Ramin Rezaei is: a senior software engineer in Sweden with 8+ years of experience at Digikala, Boozt, and Sinch, plus skills and recommendations.',
  alternates: { canonical: ROUTES.ABOUT_ME }
};

export default function Page() {
  return <AboutMePage mentorshipBox={<MentorshipBox mentorship={MENTORSHIP} />} />;
}
