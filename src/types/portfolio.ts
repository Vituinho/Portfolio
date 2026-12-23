export interface ProfileInfo {
  name: string;
  title: {
    en: string;
    pt: string;
  };
  age: number;
  shortIntro: {
    en: string;
    pt: string;
  };
  bio: {
    en: string;
    pt: string;
  };
  goals: {
    en: string;
    pt: string;
  };
  passions: {
    en: string;
    pt: string;
  };
  story: {
    en: string;
    pt: string;
  };
  avatarUrl: string;
  cvUrl: { en: string; pt: string };
}

export type SkillCategory = 'backend' | 'cloud' | 'databases' | 'frontend' | 'tools';

export interface Skill {
  name: string;
  icon: string;
  category: SkillCategory;
  supporting?: boolean;
  localizedName?: { en: string; pt: string };
}

export interface Project {
  id: string;
  slug: string;
  title: {
    en: string;
    pt: string;
  };
  description: {
    en: string;
    pt: string;
  };
  longDescription: {
    en: string;
    pt: string;
  };
  image?: string;
  imageAlt?: { en: string; pt: string };
  /** 'mockup': illustrative interface with synthetic data; 'sanitized': real screenshot with sensitive data hidden; 'published': captured from the public site. */
  imageKind?: 'mockup' | 'sanitized' | 'demo' | 'published';
  /** Real screenshots shown as a carousel; the first one is the cover. */
  screens?: ProjectScreen[];
  galleryImages?: string[];
  technologies: string[];
  coreTechnologies?: string[];
  category: string;
  categoryLabel?: { en: string; pt: string };
  kind?: 'professional' | 'personal';
  source?: 'private' | 'open' | 'public';
  coverLabel?: { en: string; pt: string };
  tagline?: { en: string; pt: string };
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  status?: 'completed' | 'in-progress' | 'staging' | 'live';
  year?: number;
  duration?: {
    en: string;
    pt: string;
  };
  teamSize?: number;
  myRole: {
    en: string;
    pt: string;
  };
  highlights: {
    en: string[];
    pt: string[];
  };
  challenges: {
    en: string;
    pt: string;
  };
  planned?: {
    en: string[];
    pt: string[];
  };
  lessonsLearned?: {
    en: string;
    pt: string;
  };
}

export interface Experience {
  company: string;
  position: {
    en: string;
    pt: string;
  };
  location: {
    en: string;
    pt: string;
  };
  employmentType?: 'full-time' | 'part-time' | 'contract' | 'internship' | 'apprenticeship' | 'freelance';
  startDate?: string;
  endDate?: string; // empty or "Present" / "Atual"
  /** Replaces the computed period, for a past role whose end date is not published. */
  periodLabel?: { en: string; pt: string };
  description: {
    en: string;
    pt: string;
  };
  technologies: string[];
  achievements: {
    en: string[];
    pt: string[];
  };
}

export interface GalleryPhoto {
  src: string;
  width: number;
  height: number;
  alt: { en: string; pt: string };
  /** CSS object-position used when the photo is cropped into a fixed frame. */
  focus?: string;
}

export interface ProjectScreen extends GalleryPhoto {
  title: { en: string; pt: string };
}

export interface Education {
  institution: string;
  image?: string;
  imageAlt?: { en: string; pt: string };
  program?: string;
  period?: { en: string; pt: string };
  location?: { en: string; pt: string };
  gallery?: GalleryPhoto[];
  durationMonths?: number;
  course: {
    en: string;
    pt: string;
  };
  degree: {
    en: string;
    pt: string;
  };
  startDate: string;
  endDate: string;
  description: {
    en: string;
    pt: string;
  };
  certificateLink?: string;
  grade?: string;
}

export interface RecommendationItem {
  photo?: string;
  name: string;
  position: {
    en: string;
    pt: string;
  };
  company?: string;
  location?: { en: string; pt: string };
  linkedin?: string;
  date: string; // YYYY-MM
  testimonial: {
    en: string;
    pt: string;
  };
}

export interface LanguageItem {
  name: {
    en: string;
    pt: string;
  };
  level: {
    en: string;
    pt: string;
  };
  cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  certificate?: string;
  progress: number; // 0-100
}

export interface BookItem {
  cover: string;
  title: string;
  author: string;
  genre: {
    en: string;
    pt: string;
  };
  /** Total page count; omit until the edition is confirmed. */
  pages?: number;
  status: 'reading' | 'finished' | 'want-to-read';
  rating: number; // 0-5
  startedDate?: string;
  finishedDate?: string;
  favoriteQuote?: {
    en: string;
    pt: string;
  };
  personalNotes?: {
    en: string;
    pt: string;
  };
}

export interface ContactInfo {
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
}
