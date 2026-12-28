import { MENTORSHIP_DATA, RECOMMENDATION_PAGE_DATA } from '@/data';

interface RecommendationsNavProps {
  recommendationsCount: number;
  mentorshipReviewsCount: number;
}

export function RecommendationsNav({
  recommendationsCount,
  mentorshipReviewsCount
}: RecommendationsNavProps) {
  const sections = [
    {
      count: recommendationsCount,
      id: RECOMMENDATION_PAGE_DATA.colleaguesSectionId,
      label: RECOMMENDATION_PAGE_DATA.colleaguesLabel
    },
    {
      count: mentorshipReviewsCount,
      id: MENTORSHIP_DATA.sectionId,
      label: MENTORSHIP_DATA.title
    }
  ];

  return (
    <nav aria-label="Recommendation sections" className="mt-8 flex justify-center gap-3">
      {sections.map(({ id, label, count }) => (
        <a
          key={id}
          href={`#${id}`}
          className="border border-slate-300/40 px-4 py-1 transition-colors duration-200 hover:border-amber-500 hover:text-amber-500"
        >
          {label} ({count})
        </a>
      ))}
    </nav>
  );
}
