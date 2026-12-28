'use client';

import { Fragment, type ReactNode } from 'react';

import dynamic from 'next/dynamic';
import Image from 'next/image';

import { clsx } from 'clsx';

import {
  ABOUT_ME_COMPONENT_NAMES,
  ABOUT_ME_CONTENT_TYPE,
  ABOUT_ME_DATA,
  type AboutMeContentItem,
  GENERAL_SITE_DATA,
  PERSONAL_DATA
} from '@/data';
import { ContentContainer } from '@/layout/components';
import { ResumeDownloaderButton } from '@/shared/components';
import { animator } from '@/shared/helpers';

import styles from './about-me.module.scss';
import { RecommendationsBox } from './components';
import { renderContent } from './helper';

const PixelCanvas = dynamic(
  () =>
    import('@/shared/components/pixel-canvas').then((module) => ({
      default: module.PixelCanvas
    })),
  { ssr: false }
);

const DecryptedText = dynamic(
  () =>
    import('@/shared/components/decrypted-text').then((module) => ({
      default: module.DecryptedText
    })),
  { ssr: false }
);

const ABOUT_ME_COMPONENTS = {
  [ABOUT_ME_COMPONENT_NAMES.recommendations]: (
    <RecommendationsBox key={ABOUT_ME_COMPONENT_NAMES.recommendations} />
  ),
  [ABOUT_ME_COMPONENT_NAMES.competition]: (
    <div
      style={{ maxHeight: 575 }}
      key={ABOUT_ME_COMPONENT_NAMES.competition}
      className="flex items-center justify-center px-5 relative select-none py-5 overflow-hidden"
    >
      <Image
        width={400}
        height={575}
        loading="lazy"
        draggable={false}
        alt={PERSONAL_DATA.fullName}
        title={PERSONAL_DATA.fullName}
        src="/images/personal-images/02.png"
        className="pointer-events-none z-20 mt-4"
      />
    </div>
  )
} as const;

interface AboutMePageProps {
  // Rendered on the server and passed in, so the reviews never reach the client bundle.
  mentorshipBox?: ReactNode;
}

export function AboutMePage({ mentorshipBox = null }: AboutMePageProps) {
  const { resumeText } = GENERAL_SITE_DATA.aboutMe;
  return (
    <ContentContainer className="text-center">
      <div className="relative mb-10 flex w-full select-none justify-center">
        <Image
          width={384}
          height={480}
          loading="eager"
          fetchPriority="high"
          className="pointer-events-none z-20 w-4/5 max-w-96"
          draggable={false}
          src={ABOUT_ME_DATA.heroURL}
          alt={PERSONAL_DATA.fullName}
          title={PERSONAL_DATA.fullName}
        />

        <PixelCanvas
          playOnes
          color="green"
          className="absolute z-0 h-full w-full grayscale invert duration-500 hover:grayscale-0 dark:invert-0"
        />
      </div>
      <DecryptedText
        sequential
        speed={150}
        parentClassName={clsx(
          'w-full text-left text-4xl font-extrabold font-title',
          animator({ name: 'fadeInUp' })
        )}
        text={`About ${PERSONAL_DATA.firstName}`}
      />
      <p className={clsx('mt-1 text-left text-xl', animator({ name: 'fadeInUp' }))}>
        {`${PERSONAL_DATA.fullName} | ${PERSONAL_DATA.title}`}
      </p>
      <div
        className={clsx(
          'mb-5 mt-4 flex flex-col gap-4 text-left text-lg',
          animator({ name: 'fadeIn' }),
          styles['about-me']
        )}
      >
        {ABOUT_ME_DATA.content.map((item: AboutMeContentItem, index: number) => {
          if (item.type === ABOUT_ME_CONTENT_TYPE.component) {
            if (item.name === ABOUT_ME_COMPONENT_NAMES.mentorship) {
              return <Fragment key={item.name}>{mentorshipBox}</Fragment>;
            }
            return ABOUT_ME_COMPONENTS[item.name];
          }
          return renderContent(index, item);
        })}
      </div>

      <div className="my-10 flex flex-col items-start gap-4">
        <p className="text-xl">{resumeText}</p>
        <ResumeDownloaderButton />
      </div>

      <br />
    </ContentContainer>
  );
}
