export interface Project {
  title: string;
  category: string;
  tag: string[];
  description: string;
  technologies: string[];
  imageSrc: string;
  githubLink?: string;
}

export interface Blog {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  date: string;
  slug: string;
}

export interface ProfileItem {
  label: string;
  page: string;
}

export interface ReadingItem {
  imageUrl: string;
  notesLink: string;
  bookName: string;
  bookAuthor: string;
  description: string;
  bookLink: string;
  className: string;
}

export interface AchievementItem {
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  isCompleted: boolean;
}

export interface EducationItem {
  institutionLogo: string;
  degree: string;
  institution: string;
  date: string;
  activities: string;
}

export type Toc = {
  value: string;
  depth: number;
  url: string;
}[];
