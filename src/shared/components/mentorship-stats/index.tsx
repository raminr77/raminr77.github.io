import { MENTORSHIP_DATA } from '@/data';
import type { Mentorship } from '@/shared/types/mentorship';

interface MentorshipStatsProps {
  mentorship: Mentorship;
}

export function MentorshipStats({ mentorship }: MentorshipStatsProps) {
  const { topTags, reviewsCount, averageRating } = mentorship;

  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-x-10 gap-y-4">
      <p className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-amber-500 font-title">
          {averageRating.toFixed(1)}
          <span aria-hidden="true"> ★</span>
        </span>
        <span>{MENTORSHIP_DATA.ratingLabel}</span>
      </p>

      <p className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-amber-500 font-title">
          {reviewsCount}
        </span>
        <span>{MENTORSHIP_DATA.reviewsLabel}</span>
      </p>

      {topTags.length > 0 && (
        <div className="flex w-full flex-wrap items-center justify-center gap-2">
          <span>{MENTORSHIP_DATA.topTagsLabel}</span>
          {topTags.map((tag: string) => (
            <span
              key={tag}
              className="rounded bg-slate-200 px-2 text-sm leading-6 dark:bg-slate-600/50"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
