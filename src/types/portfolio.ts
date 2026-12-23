export type ThemeMode = 'dark' | 'light';

export type ProjectViewMode = 'spreads' | 'index';

export type PreviewVariant = 'voltgrid' | 'vehicle-rental';

export interface SocialLinkSlot {
  id: string;
  label: string;
  href: string | null;
  handle: string;
  status: 'ready' | 'pending';
}

export interface ProfileData {
  fullName: string;
  firstName: string;
  lastName: string;
  monogram: string;
  roleTitle: string;
  availabilityLabel: string;
  locationLabel: string;
  timezone: string;
  headlineThesis: string;
  aboutParagraphs: string[];
  email: string | null;
  phone: string;
  resumeUrl: string;
  photoUrl: string;
  coreStackRibbon: string[];
  metadata: Array<{ label: string; value: string; href?: string }>;
  socials: SocialLinkSlot[];
  softSkills: string[];
}

export interface MicroserviceNode {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  role: string;
  interactsWith: string[];
}

export interface ProjectChapter {
  index: string;
  heading: string;
  body: string;
  bullets?: string[];
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  roleLabel: string;
  previewVariant: PreviewVariant;
  previewDisclaimer: string;
  summary: string;
  technologies: string[];
  features: string[];
  dashboards: string[];
  services: MicroserviceNode[];
  communicationSummary: string;
  liveUrl: string | null;
  repoUrl: string | null;
  chapters: ProjectChapter[];
}

export interface SkillCategory {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  accent: 'cobalt' | 'violet' | 'cyan';
  items: string[];
  note?: string;
}

export interface TimelineEntry {
  id: string;
  index: string;
  kind: 'education' | 'training';
  periodLabel: string;
  title: string;
  organization: string;
  detail: string;
  badge?: string;
}
