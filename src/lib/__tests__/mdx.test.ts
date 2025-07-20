import fs from 'fs';
import path from 'path';
import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { 
  parseMDXFile, 
  extractTableOfContents, 
  getSlugFromFilePath 
} from '../mdx';

// Mock file system for testing
const mockGuideline = `---
title: "Test Guideline"
summary: "A test guideline"
tags: ["test", "mock"]
lastUpdated: "2024-01-15"
version: "1.0"
category: "General"
---

# Test Guideline

## Section 1

Content for section 1.

### Subsection 1.1

Content for subsection 1.1.

## Section 2

Content for section 2.
`;

describe('MDX Processing', () => {
  const testFilePath = path.join(__dirname, 'test-guideline.mdx');

  beforeEach(() => {
    // Create test file
    fs.writeFileSync(testFilePath, mockGuideline);
  });

  afterEach(() => {
    // Clean up test file
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
  });

  describe('parseMDXFile', () => {
    it('should parse frontmatter and content correctly', () => {
      const result = parseMDXFile(testFilePath);
      
      expect(result.frontmatter.title).toBe('Test Guideline');
      expect(result.frontmatter.summary).toBe('A test guideline');
      expect(result.frontmatter.tags).toEqual(['test', 'mock']);
      expect(result.frontmatter.category).toBe('General');
      expect(result.content).toContain('# Test Guideline');
    });

    it('should throw error for missing required fields', () => {
      const invalidContent = `---
title: "Test Guideline"
---

# Test Content`;
      
      fs.writeFileSync(testFilePath, invalidContent);
      
      expect(() => parseMDXFile(testFilePath)).toThrow('Missing required frontmatter field');
    });

    it('should throw error for invalid category', () => {
      const invalidContent = `---
title: "Test Guideline"
summary: "A test guideline"
tags: ["test"]
lastUpdated: "2024-01-15"
version: "1.0"
category: "InvalidCategory"
---

# Test Content`;
      
      fs.writeFileSync(testFilePath, invalidContent);
      
      expect(() => parseMDXFile(testFilePath)).toThrow('Invalid category');
    });
  });

  describe('extractTableOfContents', () => {
    it('should extract headings correctly', () => {
      const content = `# Heading 1
## Heading 2
### Heading 3
## Another Heading 2`;
      
      const toc = extractTableOfContents(content);
      
      expect(toc).toHaveLength(1);
      expect(toc[0].title).toBe('Heading 1');
      expect(toc[0].level).toBe(1);
      expect(toc[0].children).toHaveLength(2);
      expect(toc[0].children![0].title).toBe('Heading 2');
      expect(toc[0].children![0].children).toHaveLength(1);
      expect(toc[0].children![0].children![0].title).toBe('Heading 3');
    });

    it('should generate proper IDs for headings', () => {
      const content = `# Test Heading With Spaces
## Another-Heading_With_Special!Characters`;
      
      const toc = extractTableOfContents(content);
      
      expect(toc[0].id).toBe('test-heading-with-spaces');
      expect(toc[0].children![0].id).toBe('another-heading-with-specialcharacters');
    });
  });

  describe('getSlugFromFilePath', () => {
    it('should extract slug from file path', () => {
      const filePath = '/path/to/test-guideline.mdx';
      const slug = getSlugFromFilePath(filePath);
      
      expect(slug).toBe('test-guideline');
    });
  });
});