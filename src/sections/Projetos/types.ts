export interface CoverArtConfig {
  accent: 'purple' | 'orange' | 'cyan' | 'pink' | 'green' | 'yellow';
  monogram: string;
  company: string;
  segment: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  period: string;
  highlights: string[];
  technologies: string[];
  coverColor?: string;
  coverImage?: string;
  coverArt?: CoverArtConfig;
}

export interface AllProject {
  id: string;
  name: string;
  shortDesc: string;
  technologies: string[];
  link?: string;
  github?: string;
  type: 'internal' | 'study' | 'training' | 'technicalChallenge';
  coverColor?: string;
  coverImage?: string;
  coverArt?: CoverArtConfig;
}
