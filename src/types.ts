export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

export interface LightboxPayload {
  images: LightboxImage[];
  startIndex?: number;
  details?: {
    paragraphs: string[];
    internalLink?: { label: string; to: string };
    externalLink?: { label: string; href: string };
  };
}

export interface ProfileData {
  firstName: string;
  lastName: string;
  initials: string;
  subtitle: string;
  statusBadge: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  githubHandle: string;
  githubUrl: string;
  profileImage: string;
  aboutParagraphs: {
    lead: string;
    body: string;
  };
}

export interface ExperienceItem {
  id: string;
  dates: string;
  role: string;
  organization: string;
  location: string;
  heroImage: LightboxImage;
  intro: string;
  researchHighlight: {
    title: string;
    meta: string;
    description: string;
    route: string;
    linkLabel: string;
  };
  highlightsLabel: string;
  highlights: Array<{ date: string; text: string }>;
  gallery: LightboxImage[];
}

export interface EducationItem {
  dates: string;
  institution: string;
  degree: string;
  faculty?: string;
  gpa: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
  notes?: Array<{ label: string; text: string }>;
}

export interface TerminalLine {
  type: 'prompt' | 'ok' | 'ai';
  text?: string;
  label?: string;
  badge?: string;
}

export interface ProjectSummary {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  coverType: 'mobile' | 'web' | 'cli';
  coverImages?: Array<{ src: string; alt: string }>;
  terminalLines?: TerminalLine[];
  route?: string;
  externalUrl?: string;
  ctaLabel: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  meta: string;
  description: string;
  coverImage: LightboxImage;
  gallery?: LightboxImage[];
  details?: LightboxPayload['details'];
}

export interface ActivityGroup {
  id: string;
  title: string;
  items: ActivityItem[];
}

export interface CertificationItem {
  id: string;
  category: string;
  title: string;
  date: string;
  issuer: string;
  verificationCode?: string;
  description: string;
  image: LightboxImage;
}

export type CertificateCategory = 'All' | 'Robotics' | 'International & Camps' | 'Aviation & Science';

export interface CertificateItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: Exclude<CertificateCategory, 'All'>;
  image: LightboxImage;
}
