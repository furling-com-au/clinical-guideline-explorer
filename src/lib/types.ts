// TypeScript interfaces for guideline data models

export interface GuidelineFrontmatter {
  title: string;
  summary: string;
  tags: string[];
  lastUpdated: string;
  version: string;
  category: 'Emergency' | 'Pediatrics' | 'General' | 'Specialty';
}

export interface Guideline {
  slug: string;
  frontmatter: GuidelineFrontmatter;
  content: string;
  tableOfContents: TOCItem[];
}

export interface TOCItem {
  id: string;
  title: string;
  level: number;
  children?: TOCItem[];
}

export interface ProcessedGuideline {
  slug: string;
  frontmatter: GuidelineFrontmatter;
  content: string;
  compiledSource: string;
}

// MDX processing types
export interface MDXContent {
  frontmatter: GuidelineFrontmatter;
  content: string;
}

export interface GuidelineMetadata {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  category: string;
  lastUpdated: string;
  version: string;
}