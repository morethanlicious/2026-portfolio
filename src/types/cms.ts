import {
  CertificationItem,
  ExperienceItem,
  ProjectItem,
} from './portfolio';

export interface ElementTransform {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
  zIndex: number;
  visible: boolean;
  locked: boolean;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  lineHeight?: number;
  textAlign?: 'left' | 'center' | 'right';
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  padding?: number;
  textOverride?: string;
  imageOverride?: string;
}

export interface TypographyConfig {
  fontFamily: string;
  headingWeight: number;
  bodyWeight: number;
  letterSpacing: number;
  fontSizeScale: number;
}

export interface CustomThemeConfig {
  accent: string;
  accentSecondary: string;
  accentLight: string;
  accentDark: string;
  accentSoft: string;
  background: string;
  ink: string;
  showGrid: boolean;
  isDarkMode: boolean;
}

export interface CustomCanvasBlock {
  id: string;
  type: 'text' | 'image' | 'badge' | 'shape';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  scale: number;
  rotate: number;
  opacity: number;
  zIndex: number;
  color: string;
  bgColor: string;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
}

export interface EditableProfile {
  brandLogo: string;
  fullName: string;
  headlineTitle: string;
  headlineBadge: string;
  headlineTagline: string;
  headlineRole: string;
  aboutRole: string;
  aboutPill: string;
  aboutHeadingPrefix: string;
  aboutHeadingHighlight1: string;
  aboutHeadingMiddle: string;
  aboutHeadingHighlight2: string;
  availability: string;
  bio: string;
  portraitUrl: string;
  email: string;
  whatsappUrl: string;
  whatsappDisplay: string;
  linkedinUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  footerTitle: string;
  footerSubtitle: string;
  stats: { label: string; value: string }[];
}

export interface HardSkillItem {
  name: string;
  group: string;
}

export interface PortfolioCMSState {
  profile: EditableProfile;
  hardSkills: HardSkillItem[];
  projects: ProjectItem[];
  workExperience: ExperienceItem[];
  organizations: ExperienceItem[];
  certifications: CertificationItem[];
  typography: TypographyConfig;
  theme: CustomThemeConfig;
  transforms: Record<string, ElementTransform>;
  customBlocks: CustomCanvasBlock[];
  adminPasscode: string;
}
