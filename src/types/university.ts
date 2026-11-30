export type Language = 'ru' | 'tj' | 'en';

export type LocalizedText = Record<Language, string>;

export type FacultyCategory = 'all' | 'engineering' | 'ict' | 'design' | 'economics';

export interface Specialty {
  code: string;
  name: LocalizedText;
  degree: 'bachelor' | 'master' | 'phd';
  duration: LocalizedText;
  format: LocalizedText;
}

export interface Faculty {
  id: string;
  category: Exclude<FacultyCategory, 'all'>;
  name: LocalizedText;
  shortName: LocalizedText;
  description: LocalizedText;
  deanPlaceholder: LocalizedText;
  location: LocalizedText;
  image?: string;
  svgMotif: 'ai' | 'design' | 'engineering' | 'telecom' | 'economics' | 'management' | 'joint';
  specialties: Specialty[];
}

export type NewsCategory = 'all' | 'university' | 'conference' | 'students' | 'international' | 'announcement';

export interface NewsArticle {
  id: string;
  category: Exclude<NewsCategory, 'all'>;
  date: string;
  isPlaceholderTemplate?: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  content: LocalizedText[];
  image?: string;
  author: LocalizedText;
  readTime: LocalizedText;
}

export type GalleryCategory = 'all' | 'campus' | 'library' | 'labs' | 'studios' | 'events';

export interface GalleryPhoto {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
}

export interface AdmissionApplicationDraft {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  facultyId: string;
  specialtyCode: string;
  degreeLevel: 'bachelor' | 'master' | 'phd';
  studyFormat: 'fulltime' | 'distance';
  notes: string;
  mode: 'backend_submitted' | 'frontend_draft_only';
}

export interface ContactInquiryDraft {
  id: string;
  createdAt: string;
  fullName: string;
  contact: string;
  subject: string;
  message: string;
  mode: 'backend_submitted' | 'frontend_draft_only';
}
