export interface Project {
  id: string;
  slug: string;
  title: string;
  status: string;
  category: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  technologiesUsed: string[];
  hardwareUsed: string[];
  softwareUsed: string[];
  developmentStage: string;
  learningValue: string;
  useCases: string[];
  futureScope: string[];
  image: string;
  detailRoute: string;
}
