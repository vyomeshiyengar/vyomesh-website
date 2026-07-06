export type ProjectCategory =
  | "Internships"
  | "Competitions"
  | "Non-profit"
  | "School"
  | "Personal Projects";

export type CTAKind = "case-study" | "external";

export interface Project {
  slug: string;
  company: string;
  role: string;
  period: string;
  tagline: string;
  category: ProjectCategory;
  ctaLabel: string;
  ctaKind: CTAKind;
  externalUrl?: string;
  featured: boolean;
  featuredDescription?: string;
  featuredSkills?: string[];
}

export interface ContentImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface ContentBlock {
  heading?: string;
  hideToc?: boolean;
  paragraphs?: string[];
  listItems?: string[];
  listOrdered?: boolean;
  images?: ContentImage[];
  imagesMaxWidth?: number;
  blockCaption?: string;
  imageFloat?: boolean;
  imageFloatReverse?: boolean;
  imageCentered?: boolean;
  callout?: boolean;
  columns?: boolean;
  subBlocks?: ContentBlock[];
  findingNumber?: number;
  quote?: string;
  quoteIcon?: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface TeamMember {
  name: string;
  role: string;
  linkedIn?: string;
}

export interface CaseStudy {
  slug: string;
  pageTitle: string;
  subtitle: string;
  accentColor?: string;
  headerDark?: boolean;
  skills: string[];
  results: string[];
  timeline: string;
  team: TeamMember[];
  isNDA: boolean;
  sections: ContentBlock[];
  gallery?: GalleryPhoto[];
  relatedWork: string[]; // 2 slugs
  specialThanks?: string;
  externalLink?: { label: string; url: string };
  calloutBg?: string;
  galleryTitle?: string;
  galleryDescription?: string;
}

export interface Employer {
  name: string;
  logoSrc: string;
  logoAlt: string;
}
