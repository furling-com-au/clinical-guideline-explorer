import { describe, it, expect } from '@jest/globals';
import { 
  getAllGuidelines, 
  getGuidelineBySlug,
  getGuidelinesByCategory,
  getGuidelinesByTags,
  searchGuidelines,
  getGuidelineCategories,
  getGuidelineTags,
  getGuidelineStats
} from '../guidelines';

describe('MDX Content Processing Integration', () => {
  describe('getAllGuidelines', () => {
    it('should fetch and process all guidelines', async () => {
      const guidelines = await getAllGuidelines();
      
      expect(guidelines).toBeDefined();
      expect(Array.isArray(guidelines)).toBe(true);
      expect(guidelines.length).toBeGreaterThan(0);
      
      // Check that each guideline has required properties
      guidelines.forEach(guideline => {
        expect(guideline.slug).toBeDefined();
        expect(guideline.title).toBeDefined();
        expect(guideline.summary).toBeDefined();
        expect(Array.isArray(guideline.tags)).toBe(true);
        expect(guideline.category).toBeDefined();
        expect(guideline.lastUpdated).toBeDefined();
        expect(guideline.version).toBeDefined();
      });
    });

    it('should include febrile-child guideline', async () => {
      const guidelines = await getAllGuidelines();
      const febrileChild = guidelines.find(g => g.slug === 'febrile-child');
      
      expect(febrileChild).toBeDefined();
      expect(febrileChild?.title).toBe('Febrile Child Assessment and Management');
      expect(febrileChild?.category).toBe('Pediatrics');
      expect(febrileChild?.tags).toContain('pediatrics');
      expect(febrileChild?.tags).toContain('fever');
    });
  });

  describe('getGuidelineBySlug', () => {
    it('should fetch specific guideline with full content', async () => {
      const guideline = await getGuidelineBySlug('febrile-child');
      
      expect(guideline).toBeDefined();
      expect(guideline?.slug).toBe('febrile-child');
      expect(guideline?.frontmatter.title).toBe('Febrile Child Assessment and Management');
      expect(guideline?.content).toContain('# Febrile Child Assessment and Management');
      expect(guideline?.tableOfContents).toBeDefined();
      expect(Array.isArray(guideline?.tableOfContents)).toBe(true);
    });

    it('should return null for non-existent guideline', async () => {
      const guideline = await getGuidelineBySlug('non-existent-guideline');
      expect(guideline).toBeNull();
    });

    it('should generate proper table of contents', async () => {
      const guideline = await getGuidelineBySlug('febrile-child');
      
      expect(guideline?.tableOfContents).toBeDefined();
      expect(guideline?.tableOfContents.length).toBeGreaterThan(0);
      
      // Check that TOC has proper structure
      const toc = guideline?.tableOfContents;
      
      // The main heading should be level 1
      expect(toc?.[0].level).toBe(1);
      expect(toc?.[0].title).toBe('Febrile Child Assessment and Management');
      
      // Overview should be a child of the main heading
      const overviewSection = toc?.[0].children?.find(item => 
        item.title === 'Overview'
      );
      expect(overviewSection).toBeDefined();
      expect(overviewSection?.level).toBe(2);
      expect(overviewSection?.id).toBe('overview');
    });
  });

  describe('getGuidelinesByCategory', () => {
    it('should filter guidelines by category', async () => {
      const pediatricsGuidelines = await getGuidelinesByCategory('Pediatrics');
      
      expect(Array.isArray(pediatricsGuidelines)).toBe(true);
      expect(pediatricsGuidelines.length).toBeGreaterThan(0);
      
      pediatricsGuidelines.forEach(guideline => {
        expect(guideline.category).toBe('Pediatrics');
      });
    });

    it('should be case insensitive', async () => {
      const pediatricsGuidelines = await getGuidelinesByCategory('pediatrics');
      expect(pediatricsGuidelines.length).toBeGreaterThan(0);
    });
  });

  describe('getGuidelinesByTags', () => {
    it('should filter guidelines by tags', async () => {
      const feverGuidelines = await getGuidelinesByTags(['fever']);
      
      expect(Array.isArray(feverGuidelines)).toBe(true);
      expect(feverGuidelines.length).toBeGreaterThan(0);
      
      feverGuidelines.forEach(guideline => {
        expect(guideline.tags.some(tag => 
          tag.toLowerCase().includes('fever')
        )).toBe(true);
      });
    });
  });

  describe('searchGuidelines', () => {
    it('should search guidelines by title', async () => {
      const results = await searchGuidelines('febrile');
      
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      
      const febrileChild = results.find(g => g.slug === 'febrile-child');
      expect(febrileChild).toBeDefined();
    });

    it('should search guidelines by summary', async () => {
      const results = await searchGuidelines('assessment');
      
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
    });

    it('should search guidelines by tags', async () => {
      const results = await searchGuidelines('pediatrics');
      
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
    });
  });

  describe('getGuidelineCategories', () => {
    it('should return all unique categories', async () => {
      const categories = await getGuidelineCategories();
      
      expect(Array.isArray(categories)).toBe(true);
      expect(categories.length).toBeGreaterThan(0);
      expect(categories).toContain('Pediatrics');
      expect(categories).toContain('General');
    });
  });

  describe('getGuidelineTags', () => {
    it('should return all unique tags', async () => {
      const tags = await getGuidelineTags();
      
      expect(Array.isArray(tags)).toBe(true);
      expect(tags.length).toBeGreaterThan(0);
      expect(tags).toContain('pediatrics');
      expect(tags).toContain('fever');
    });
  });

  describe('getGuidelineStats', () => {
    it('should return comprehensive statistics', async () => {
      const stats = await getGuidelineStats();
      
      expect(stats.totalGuidelines).toBeGreaterThan(0);
      expect(stats.categoriesCount).toBeGreaterThan(0);
      expect(stats.tagsCount).toBeGreaterThan(0);
      expect(Array.isArray(stats.categories)).toBe(true);
      
      stats.categories.forEach(category => {
        expect(category.name).toBeDefined();
        expect(typeof category.count).toBe('number');
        expect(category.count).toBeGreaterThan(0);
      });
    });
  });
});