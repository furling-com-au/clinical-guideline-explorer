import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { GuidelineFrontmatter, MDXContent, TOCItem } from './types';

const GUIDELINES_DIRECTORY = path.join(process.cwd(), 'src/content/guidelines');

/**
 * Parse MDX file and extract frontmatter and content
 */
export function parseMDXFile(filePath: string): MDXContent {
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  
  // Validate frontmatter structure
  const frontmatter = validateFrontmatter(data);
  
  return {
    frontmatter,
    content
  };
}

/**
 * Validate and type-check frontmatter data
 */
export function validateFrontmatter(data: Record<string, unknown>): GuidelineFrontmatter {
  const requiredFields = ['title', 'summary', 'tags', 'lastUpdated', 'version', 'category'];
  
  for (const field of requiredFields) {
    if (!data[field]) {
      throw new Error(`Missing required frontmatter field: ${field}`);
    }
  }
  
  // Validate category enum
  const validCategories = ['Emergency', 'Pediatrics', 'General', 'Specialty'];
  const category = data.category as string;
  if (!validCategories.includes(category)) {
    throw new Error(`Invalid category: ${category}. Must be one of: ${validCategories.join(', ')}`);
  }
  
  // Ensure tags is an array
  if (!Array.isArray(data.tags)) {
    throw new Error('Tags must be an array');
  }
  
  return {
    title: data.title as string,
    summary: data.summary as string,
    tags: data.tags as string[],
    lastUpdated: data.lastUpdated as string,
    version: data.version as string,
    category: category as GuidelineFrontmatter['category']
  };
}

/**
 * Extract table of contents from MDX content
 */
export function extractTableOfContents(content: string): TOCItem[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const headings: TOCItem[] = [];
  let match;
  
  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const title = match[2].trim();
    const id = generateHeadingId(title);
    
    headings.push({
      id,
      title,
      level
    });
  }
  
  return buildNestedTOC(headings);
}

/**
 * Generate URL-friendly ID from heading text
 */
function generateHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[_\s]+/g, '-') // Replace underscores and spaces with hyphens
    .trim();
}

/**
 * Build nested table of contents structure
 */
function buildNestedTOC(headings: TOCItem[]): TOCItem[] {
  const result: TOCItem[] = [];
  const stack: TOCItem[] = [];
  
  for (const heading of headings) {
    // Remove items from stack that are at same or deeper level
    while (stack.length > 0 && stack[stack.length - 1].level >= heading.level) {
      stack.pop();
    }
    
    if (stack.length === 0) {
      // Top level heading
      result.push(heading);
    } else {
      // Nested heading
      const parent = stack[stack.length - 1];
      if (!parent.children) {
        parent.children = [];
      }
      parent.children.push(heading);
    }
    
    stack.push(heading);
  }
  
  return result;
}

/**
 * Get all guideline file paths
 */
export function getGuidelineFilePaths(): string[] {
  if (!fs.existsSync(GUIDELINES_DIRECTORY)) {
    return [];
  }
  
  const files = fs.readdirSync(GUIDELINES_DIRECTORY);
  return files
    .filter(file => file.endsWith('.mdx'))
    .map(file => path.join(GUIDELINES_DIRECTORY, file));
}

/**
 * Extract slug from file path
 */
export function getSlugFromFilePath(filePath: string): string {
  const fileName = path.basename(filePath, '.mdx');
  return fileName;
}

/**
 * Process frontmatter for display
 */
export function processFrontmatter(frontmatter: GuidelineFrontmatter): GuidelineFrontmatter {
  return {
    ...frontmatter,
    // Ensure tags are properly formatted
    tags: frontmatter.tags.map(tag => tag.trim()),
    // Ensure dates are properly formatted
    lastUpdated: new Date(frontmatter.lastUpdated).toISOString().split('T')[0]
  };
}

/**
 * Process MDX content for rendering
 * This function can be extended to transform or enhance MDX content
 */
export function processMDXContent(content: string): string {
  // Currently just returns the content as-is
  // This function can be extended to add preprocessing steps
  return content;
}