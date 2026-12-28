import Image from 'next/image';

import { clsx } from 'clsx';

import type { JourneyItem } from '@/data/journey';
import { Icons, PixelCanvas, TrackedAnchor } from '@/shared/components';
import { GTM_EVENTS } from '@/shared/constants';
import { animator } from '@/shared/helpers';
import { getStaggerDelay } from '@/shared/helpers/stagger-delay';

import styles from './journey-card.module.scss';

const TITLE_CLASSES = clsx(
  styles['journey-card__title'],
  'text-xl tracking-wide pb-2 border-b border-slate-300/40 mb-3 duration-500 font-title'
);

interface JourneyCardProps {
  data: JourneyItem;
  order?: number;
  className?: string;
  disableAnimation?: boolean;
}

export function JourneyCard({
  data,
  className,
  order = 1,
  disableAnimation = false
}: JourneyCardProps) {
  const animationDelay = `${getStaggerDelay(order - 1)}s`;
  const { title, description, date, year, url, items, location } = data;

  return (
    <div
      className={clsx(
        styles['journey-card'],
        'flex w-full text-lg justify-center gap-4 max-md:flex-col max-md:items-center max-md:gap-6',
        className
      )}
    >
      <div
        className={clsx(
          'float-animation relative flex h-20 min-h-20 w-20 min-w-20 select-none items-center justify-center overflow-hidden border-2 border-slate-300/40 duration-500',
          styles['journey-card__circle']
        )}
      >
        <span
          style={disableAnimation ? undefined : { animationDelay }}
          className={clsx(
            'pointer-events-none absolute text-xl font-extrabold tracking-wide font-title',
            !disableAnimation && animator({ name: 'fadeIn' })
          )}
        >
          {year}
        </span>
        <PixelCanvas color="yellow" autoPlay />
      </div>

      <div
        style={disableAnimation ? undefined : { animationDelay }}
        className={clsx(
          'relative flex w-full flex-col gap-3',
          !disableAnimation && animator({ name: 'fadeIn' })
        )}
      >
        <div className="flex select-none flex-col">
          {url ? (
            <TrackedAnchor
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                TITLE_CLASSES,
                'flex items-center gap-2 hover:text-amber-500 flex-wrap'
              )}
              trackingPayload={GTM_EVENTS.CHECK_EXPERIENCE(title)}
            >
              <span>{title}</span>
              <Icons name="share" />
            </TrackedAnchor>
          ) : (
            <p className={clsx(TITLE_CLASSES)}>{title}</p>
          )}

          <div className="flex items-center justify-between flex-wrap">
            <span>{location}</span>
            <span>{date}</span>
          </div>
        </div>

        <div className="mt-2">
          <div dangerouslySetInnerHTML={{ __html: description }} />

          {items && (
            <ul className="ml-4 mt-2 list-disc leading-8">
              {items.map((item: string, index: number) => (
                <li key={index}>
                  <div dangerouslySetInnerHTML={{ __html: item }} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {data.video && (
          <div className="my-2 overflow-hidden rounded-lg flex flex-col items-center justify-center">
            <video
              src={data.video.src}
              loop={data.video.loop}
              muted={data.video.muted}
              autoPlay={data.video.autoPlay}
              controls={data.video.controls}
              className="w-full rounded-lg overflow-hidden"
            />
            <p className="text-sm mt-2 w-full text-center">{data.video.alt}</p>
          </div>
        )}

        {data.image && (
          <div className="my-4 w-full overflow-hidden rounded-lg flex flex-col items-center justify-center">
            <Image
              loading="lazy"
              alt={data.image.alt}
              src={data.image.src}
              width={data.image.width}
              height={data.image.height}
              className="w-full h-full object-cover overflow-hidden rounded-lg"
            />
            <p className="text-sm mt-2 w-full text-center">{data.image.alt}</p>
          </div>
        )}
      </div>
    </div>
  );
}
