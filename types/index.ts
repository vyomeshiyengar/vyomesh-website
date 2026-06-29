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

export interface ContentBlock {
  heading?: string;
  paragraphs?: string[];
  listItems?: string[];
  subBlocks?: ContentBlock[];
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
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
}

export interface Employer {
  name: string;
  logoSrc: string;
  logoAlt: string;
}
