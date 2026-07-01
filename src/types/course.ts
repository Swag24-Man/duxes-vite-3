// A single module inside a course's curriculum/timeline.
export interface CourseModule {
  number: number;
  title: string;
  description: string;
}

export interface Course {
  // ── Card / listing fields (used on the homepage Courses grid) ──
  id: string;
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  startDate: string | null;
  rating: number;
  reviews: number;
  offerPrice: number;
  originalPrice: number;
  learnMoreUrl: string;
  registerUrl: string;

  // ── Course details page fields ──
  subtitle: string;
  duration: string;
  weeklyCommitment: string;
  level: string;
  mode: string;
  shortDescription: string;
  about: string;
  targetAudience: string[];
  prerequisites: string[];
  learningOutcomes: string[];
  modules: CourseModule[];
  labsCapstone: string;
  suggestedHardwareTools: string[];
  assessmentCertification: string;
  ctaTitle: string;
  ctaDescription: string;
}
