import { clsx } from 'clsx';

const MAX_RATING = 5;

interface StarRatingProps {
  rating: number;
  className?: string;
}

export function StarRating({ rating, className }: StarRatingProps) {
  return (
    <span
      role="img"
      aria-label={`Rated ${rating} out of ${MAX_RATING}`}
      className={clsx('whitespace-nowrap select-none', className)}
    >
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={index < rating ? 'text-amber-500' : 'opacity-25'}
        >
          ★
        </span>
      ))}
    </span>
  );
}
