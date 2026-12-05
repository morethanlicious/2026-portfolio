export type AccentKey = 'blue' | 'lime' | 'purple';

export interface AccentTheme {
  key: AccentKey;
  label: string;
  hex: string;
  rgb: string;
}

export type ProjectCategory =
  | 'All'
  | 'Graphic Design'
  | 'Web Dev'
  | 'Photography'
  | 'Social Media';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  shortDesc: string;
  fullDesc: string;
  role: string;
  tools: string[];
  deliverables: string[];
  accentGradient: string;
  badgeText: string;
  bannerImage?: string;
  gallery?: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  credentialNote: string;
}

export interface DraggableItemConfig {
  id: string;
  kind: 'badge' | 'star' | 'pixel';
  label?: string;
  defaultPos: { x: number; y: number };
}
