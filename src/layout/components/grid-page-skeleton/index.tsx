import { ContentContainer } from '@/layout/components/content-container';

const SKELETON_CARD_COUNT = 6;

export function GridPageSkeleton() {
  return (
    <ContentContainer>
      <div role="status" aria-label="Loading">
        <div className="mx-auto h-8 w-40 animate-pulse bg-slate-300/20" />
        <div className="mt-8 grid grid-cols-3 gap-4 max-lg:grid-cols-2 max-md:grid-cols-1">
          {Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse border border-slate-300/40 bg-slate-300/10"
            />
          ))}
        </div>
      </div>
    </ContentContainer>
  );
}
