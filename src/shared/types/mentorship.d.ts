export interface MentorshipReview {
  id: string;
  text: string;
  date: string;
  title: string;
  rating: number;
  tags: string[];
  fullName: string;
  imageURL: string | null;
}

export interface Mentorship {
  topTags: string[];
  reviewsCount: number;
  averageRating: number;
  reviews: MentorshipReview[];
}
