import type { Metadata } from 'next';

import { PERSONAL_DATA } from '@/data';
import { ContactMePage } from '@/domains/contact-me';
import { ROUTES } from '@/shared/constants';

export const metadata: Metadata = {
  title: {
    absolute: `Contact With ${PERSONAL_DATA.fullName}`
  },
  description:
    'Get in touch with Ramin Rezaei, senior software engineer in Sweden, by email, LinkedIn, or the contact form.',
  alternates: { canonical: ROUTES.CONTACT_ME }
};

export default ContactMePage;
