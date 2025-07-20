import { 
  Guideline, 
  GuidelineMetadata
} from './types';
import { 
  parseMDXFile, 
  extractTableOfContents, 
  getGuidelineFilePaths, 
  getSlugFromFilePath,
  processFrontmatter 
} from './mdx';

/**
 * Get all available guidelines metadata
 */
export async function getAllGuidelines(): Promise<GuidelineMetadata[]> {
  const filePaths = getGuidelineFilePaths();
  const guidelines: GuidelineMetadata[] = [];
  
  for (const filePath of filePaths) {
    try {
      const slug = getSlugFromFilePath(filePath);
      const { frontmatter } = parseMDXFile(filePath);
      const processedFrontmatter = processFrontmatter(frontmatter);
      
      guidelines.push({
        slug,
        title: processedFrontmatter.title,
        summary: processedFrontmatter.summary,
        tags: processedFrontmatter.tags,
        category: processedFrontmatter.category,
        lastUpdated: processedFrontmatter.lastUpdated,
        version: processedFrontmatter.version
      });
    } catch (error) {
      console.error(`Error processing guideline ${filePath}:`, error);
      // Skip invalid guidelines but continue processing others
    }
  }
  
  return guidelines.sort((a, b) => a.title.localeCompare(b.title));
}

/**
 * Get a specific guideline by slug
 */
export async function getGuidelineBySlug(slug: string): Promise<Guideline | null> {
  const filePaths = getGuidelineFilePaths();
  const targetPath = filePaths.find(path => getSlugFromFilePath(path) === slug);
  
  if (!targetPath) {
    return null;
  }
  
  try {
    const { frontmatter, content } = parseMDXFile(targetPath);
    const processedFrontmatter = processFrontmatter(frontmatter);
    const tableOfContents = extractTableOfContents(content);
    
    return {
      slug,
      frontmatter: processedFrontmatter,
      content,
      tableOfContents
    };
  } catch (error) {
    console.error(`Error processing guideline ${slug}:`, error);
    return null;
  }
}

/**
 * Get guidelines filtered by category
 */
export async function getGuidelinesByCategory(category: string): Promise<GuidelineMetadata[]> {
  const allGuidelines = await getAllGuidelines();
  return allGuidelines.filter(guideline => 
    guideline.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Get guidelines filtered by tags
 */
export async function getGuidelinesByTags(tags: string[]): Promise<GuidelineMetadata[]> {
  const allGuidelines = await getAllGuidelines();
  return allGuidelines.filter(guideline =>
    tags.some(tag => 
      guideline.tags.some(guidelineTag => 
        guidelineTag.toLowerCase().includes(tag.toLowerCase())
      )
    )
  );
}

/**
 * Search guidelines by title or summary
 */
export async function searchGuidelines(query: string): Promise<GuidelineMetadata[]> {
  const allGuidelines = await getAllGuidelines();
  const lowercaseQuery = query.toLowerCase();
  
  return allGuidelines.filter(guideline =>
    guideline.title.toLowerCase().includes(lowercaseQuery) ||
    guideline.summary.toLowerCase().includes(lowercaseQuery) ||
    guideline.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
}

/**
 * Get all unique categories from guidelines
 */
export async function getGuidelineCategories(): Promise<string[]> {
  const allGuidelines = await getAllGuidelines();
  const categories = new Set(allGuidelines.map(g => g.category));
  return Array.from(categories).sort();
}

/**
 * Get all unique tags from guidelines
 */
export async function getGuidelineTags(): Promise<string[]> {
  const allGuidelines = await getAllGuidelines();
  const tags = new Set<string>();
  
  allGuidelines.forEach(guideline => {
    guideline.tags.forEach(tag => tags.add(tag));
  });
  
  return Array.from(tags).sort();
}

/**
 * Validate guideline slug format
 */
export function isValidSlug(slug: string): boolean {
  // Slug should be kebab-case with only letters, numbers, and hyphens
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  return slugRegex.test(slug);
}

/**
 * Get guideline statistics
 */
export async function getGuidelineStats() {
  const allGuidelines = await getAllGuidelines();
  const categories = await getGuidelineCategories();
  const tags = await getGuidelineTags();
  
  return {
    totalGuidelines: allGuidelines.length,
    categoriesCount: categories.length,
    tagsCount: tags.length,
    categories: categories.map(category => ({
      name: category,
      count: allGuidelines.filter(g => g.category === category).length
    }))
  };
}