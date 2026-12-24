import type { IconKey } from '../data/siteData';

export type PublicationStatus = 'draft' | 'published' | 'archived';
export type Visibility = 'public' | 'private';

export type ApplicationStatus =
  | 'Idea'
  | 'Planning'
  | 'Prototype'
  | 'Development'
  | 'Testing'
  | 'Completed'
  | 'Production'
  | 'Archived';

export type ProjectType =
  | 'Personal'
  | 'Collaborative'
  | 'Professional Contribution'
  | 'Confidential';

export type InquiryType =
  | 'General Inquiry'
  | 'Project Inquiry'
  | 'Business Collaboration'
  | 'Technology Consultation'
  | 'Application Development';

export type MessageStatus = 'new' | 'in_review' | 'replied' | 'archived';

export interface BrandSettingsRecord {
  id: string;
  brandName: string;
  tagline: string;
  positioning: string;
  heroHeadline: string;
  heroDescription: string;
  aboutSummary: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  footerCopyright: string;
  updatedAt?: unknown;
}

export interface SolutionRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  businessChallenges: string[];
  solutionApproach: string;
  capabilities: string[];
  relatedAppSlugs: string[];
  relatedProjectSlugs: string[];
  imageUrl: string;
  iconKey: IconKey;
  accentStyle: 'blue' | 'cyan' | 'green' | 'slate' | 'amber';
  seoTitle: string;
  seoDescription: string;
  publicationStatus: PublicationStatus;
  visibility: Visibility;
  featured: boolean;
  orderIndex: number;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ApplicationRecord {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryBadge: string;
  status: ApplicationStatus;
  summary: string;
  description: string;
  architectureOverview: string;
  capabilities: string[];
  technologies: string[];
  roleScope: string;
  docUrl: string;
  externalUrl: string;
  imageUrl: string;
  galleryUrls: string[];
  relatedProjectSlugs: string[];
  iconKey: IconKey;
  accentStyle: 'blue' | 'cyan' | 'green' | 'slate' | 'amber' | 'red';
  publicationStatus: PublicationStatus;
  visibility: Visibility;
  featured: boolean;
  orderIndex: number;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PortfolioProjectRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  projectType: ProjectType;
  subtitle: string;
  description: string;
  businessChallenge: string;
  solution: string;
  contribution: string;
  technologies: string[];
  timeline: string;
  outcomes: string;
  imageUrl: string;
  imageAlt: string;
  publicationStatus: PublicationStatus;
  visibility: Visibility;
  featured: boolean;
  orderIndex: number;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TechnologyRecord {
  id: string;
  slug: string;
  name: string;
  category: string;
  role: string;
  description: string;
  iconKey: IconKey;
  highlight: boolean;
  publicationStatus: PublicationStatus;
  visibility: Visibility;
  orderIndex: number;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CareerEntry {
  period: string;
  title: string;
  organization: string;
  description: string;
  highlight?: boolean;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  focus: string;
}

export interface ExpertiseEntry {
  title: string;
  description: string;
  iconKey: IconKey;
}

export interface SocialLinkEntry {
  label: string;
  url: string;
  handle: string;
}

export interface FounderProfileRecord {
  id: string;
  fullName: string;
  professionalTitle: string;
  positioningLine: string;
  summary: string;
  bio: string;
  portraitUrl: string;
  cvDownloadUrl: string;
  skills: string[];
  expertiseAreas: ExpertiseEntry[];
  careerHistory: CareerEntry[];
  education: EducationEntry[];
  socialLinks: SocialLinkEntry[];
  showPrivateContact: boolean;
  updatedAt?: unknown;
}

export interface FounderPrivateContactRecord {
  email: string;
  phone: string;
  location: string;
  updatedAt?: unknown;
}

export interface ArticleRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  bodyParagraphs: string[];
  keyTakeaways: string[];
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  publicationStatus: PublicationStatus;
  visibility: Visibility;
  featured: boolean;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessageRecord {
  id: string;
  fullName: string;
  email: string;
  company: string;
  inquiryType: InquiryType;
  message: string;
  status: MessageStatus;
  adminNote: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MediaFileRecord {
  id: string;
  title: string;
  altText: string;
  category: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  visibility: Visibility;
  uploadedBy: string;
  createdAt?: unknown;
}

export interface AuditLogRecord {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  actorUid: string;
  actorEmail: string;
  createdAt?: unknown;
}

export interface AdminUserRecord {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'editor';
  addedBy: string;
  createdAt?: unknown;
}

export interface UserAccountRecord {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  lastLoginAt?: unknown;
  createdAt?: unknown;
}

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Idea',
  'Planning',
  'Prototype',
  'Development',
  'Testing',
  'Completed',
  'Production',
  'Archived',
];

export const PROJECT_TYPES: ProjectType[] = [
  'Personal',
  'Collaborative',
  'Professional Contribution',
  'Confidential',
];

export const INQUIRY_TYPES: InquiryType[] = [
  'General Inquiry',
  'Project Inquiry',
  'Business Collaboration',
  'Technology Consultation',
  'Application Development',
];

export const INSIGHT_CATEGORIES = [
  'SAP & ERP',
  'Manufacturing',
  'Warehouse Management',
  'Laboratory Systems',
  'IT Service Management',
  'Application Development',
  'Integration',
  'Digital Transformation',
];

export const TECH_CATEGORIES = [
  'Enterprise Core',
  'Manufacturing & Operations',
  'Frontend & Web',
  'Backend & API',
  'Databases',
  'Platform & Security',
];

export function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 96);
}
