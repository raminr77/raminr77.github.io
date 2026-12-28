import Image from 'next/image';

import { clsx } from 'clsx';

import type { MentorshipReview } from '@/shared/types/mentorship';

import { StarRating } from '../star-rating';

const AVATAR_SIZE = 48;

interface MentorshipReviewCardProps {
  id?: string;
  className?: string;
  isExcerpt?: boolean;
  review: MentorshipReview;
}

export function MentorshipReviewCard({
  id,
  review,
  className,
  isExcerpt = false
}: MentorshipReviewCardProps) {
  const { text, date, tags, title, rating, fullName, imageURL } = review;

  return (
    <article
      id={id}
      className={clsx(
        'flex flex-col gap-3 rounded-md border border-slate-300/30 bg-white/60 p-5 text-left text-base backdrop-blur-sm transition-colors duration-500 hover:border-amber-500/40 dark:border-slate-100/10 dark:bg-black/40 dark:hover:border-amber-500/40',
        className
      )}
    >
      <div className="flex items-center gap-3">
        {imageURL ? (
          <Image
            alt=""
            src={imageURL}
            loading="lazy"
            width={AVATAR_SIZE}
            height={AVATAR_SIZE}
            className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-slate-300/40 dark:ring-white/10"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-xl font-bold text-amber-500 font-title"
          >
            {fullName.charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0 grow">
          <p className="truncate font-bold font-title">{fullName}</p>
          {title && <p className="truncate text-sm opacity-80">{title}</p>}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 text-sm">
        <StarRating rating={rating} className="text-base" />
        <span className="opacity-70">{date}</span>
      </div>

      <p
        className={clsx(
          'whitespace-pre-line break-words leading-relaxed',
          isExcerpt && 'line-clamp-5'
        )}
      >
        {text}
      </p>

      {!isExcerpt && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag: string) => (
            <span
              key={tag}
              className="rounded bg-slate-200 px-2 text-xs leading-6 dark:bg-slate-600/50"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
