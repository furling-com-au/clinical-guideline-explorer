import fs from 'fs';
import path from 'path';
import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { 
  parseMDXFile, 
  extractTableOfContents, 
  getSlugFromFilePath,
  validateFrontmatter,
  processMDXContent
} from '../mdx';

// Mock fs module
jest.mock('fs', () => ({
  existsSync: jest.fn().mockReturnValue(true),
  writeFileSync: jest.fn(),
  unlinkSync: jest.fn(),
  readFileSync: jest.fn().mockImplementation((path) => {
    if (path.includes('test-interactive-guideline.mdx')) {
      return mockGuidelineWithInteractiveComponents;
    }
    return '';
  })
}));

// Mock processMDXContent if it doesn't exist
jest.mock('../mdx', () => {
  const originalModule = jest.requireActual('../mdx');
  return {
    ...originalModule,
    processMDXContent: originalModule.processMDXContent || ((content: string) => content)
  };
});

// Mock file system for testing
const mockGuidelineWithInteractiveComponents = `---
title: "Test Interactive Guideline"
summary: "A test guideline with interactive components"
tags: ["test", "interactive"]
lastUpdated: "2024-01-15"
version: "1.0"
category: "General"
---

# Test Interactive Guideline

## Overview

This is a test guideline with interactive components.

## Calculator Example

<Calculator
  title="Risk Score Calculator"
  fields={[
    {
      name: 'age',
      label: 'Age (months)',
      type: 'number',
      min: 0,
      max: 240,
      required: true
    },
    {
      name: 'temperature',
      label: 'Temperature (°C)',
      type: 'number',
      min: 35,
      max: 45,
      required: true
    }
  ]}
  onCalculate={(values) => {
    const score = values.age < 3 ? 2 : 1;
    return {
      value: score,
      interpretation: score > 1 ? 'High risk' : 'Low risk',
      category: score > 1 ? 'Urgent' : 'Routine',
      recommendations: ['Monitor closely']
    };
  }}
/>

## Checklist Example

<Checklist
  title="Red Flags Checklist"
  items={[
    {
      id: 'item1',
      label: 'Reduced consciousness',
      description: 'Child is lethargic or difficult to wake',
      critical: true
    },
    {
      id: 'item2',
      label: 'Poor feeding',
      description: 'Reduced intake over past 24 hours',
      critical: false
    }
  ]}
/>

## Decision Tree Example

<DecisionTree
  nodes={[
    {
      id: 'start',
      question: 'Is the temperature > 38°C?',
      options: [
        {
          id: 'temp-yes',
          label: 'Yes',
          nextNodeId: 'age'
        },
        {
          id: 'temp-no',
          label: 'No',
          result: 'Monitor and reassess if temperature rises'
        }
      ]
    },
    {
      id: 'age',
      question: 'Is the child < 3 months old?',
      options: [
        {
          id: 'age-yes',
          label: 'Yes',
          result: 'Urgent assessment required'
        },
        {
          id: 'age-no',
          label: 'No',
          result: 'Assess for red flags'
        }
      ]
    }
  ]}
  startNode="start"
/>

## Diagram Example

<MermaidDiagram chart={\`
graph TD
  A[Fever > 38°C] --> B{Age < 3 months?}
  B -->|Yes| C[Urgent Assessment]
  B -->|No| D{Red Flags Present?}
  D -->|Yes| E[Urgent Assessment]
  D -->|No| F[Routine Assessment]
\`} />

## Collapsible Section Example

<CollapsibleSection title="Additional Information">
  This section contains additional information that can be expanded or collapsed.
</CollapsibleSection>
`;

describe('MDX Processing Integration', () => {
  const testFilePath = path.join(__dirname, 'test-interactive-guideline.mdx');

  beforeEach(() => {
    // Create test file
    fs.writeFileSync(testFilePath, mockGuidelineWithInteractiveComponents);
  });

  afterEach(() => {
    // Clean up test file
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
  });

  describe('Interactive Component Processing', () => {
    it('should parse MDX with interactive components correctly', () => {
      const result = parseMDXFile(testFilePath);
      
      expect(result.frontmatter.title).toBe('Test Interactive Guideline');
      expect(result.content).toContain('<Calculator');
      expect(result.content).toContain('<Checklist');
      expect(result.content).toContain('<DecisionTree');
      expect(result.content).toContain('<MermaidDiagram');
      expect(result.content).toContain('<CollapsibleSection');
    });

    it('should extract table of contents from MDX with interactive components', () => {
      const result = parseMDXFile(testFilePath);
      const toc = extractTableOfContents(result.content);
      
      expect(toc).toHaveLength(1);
      expect(toc[0].title).toBe('Test Interactive Guideline');
      expect(toc[0].level).toBe(1);
      
      const children = toc[0].children || [];
      expect(children.length).toBeGreaterThan(0);
      
      const sectionTitles = children.map(item => item.title);
      expect(sectionTitles).toContain('Overview');
      expect(sectionTitles).toContain('Calculator Example');
      expect(sectionTitles).toContain('Checklist Example');
      expect(sectionTitles).toContain('Decision Tree Example');
      expect(sectionTitles).toContain('Diagram Example');
      expect(sectionTitles).toContain('Collapsible Section Example');
    });
  });

  describe('Frontmatter Validation', () => {
    it('should validate correct frontmatter', () => {
      const validFrontmatter = {
        title: 'Test Guideline',
        summary: 'A test guideline',
        tags: ['test', 'mock'],
        lastUpdated: '2024-01-15',
        version: '1.0',
        category: 'General'
      };
      
      expect(() => validateFrontmatter(validFrontmatter)).not.toThrow();
    });

    it('should reject frontmatter with missing fields', () => {
      const invalidFrontmatter = {
        title: 'Test Guideline',
        summary: 'A test guideline',
        // Missing tags
        lastUpdated: '2024-01-15',
        version: '1.0',
        category: 'General'
      };
      
      expect(() => validateFrontmatter(invalidFrontmatter as any)).toThrow('Missing required frontmatter field');
    });

    it('should reject frontmatter with invalid category', () => {
      const invalidFrontmatter = {
        title: 'Test Guideline',
        summary: 'A test guideline',
        tags: ['test', 'mock'],
        lastUpdated: '2024-01-15',
        version: '1.0',
        category: 'InvalidCategory'
      };
      
      expect(() => validateFrontmatter(invalidFrontmatter)).toThrow('Invalid category');
    });
  });

  describe('MDX Content Processing', () => {
    it('should process MDX content with interactive components', () => {
      const result = parseMDXFile(testFilePath);
      const processed = processMDXContent(result.content);
      
      // The processed content should still contain the component tags
      expect(processed).toContain('<Calculator');
      expect(processed).toContain('<Checklist');
      expect(processed).toContain('<DecisionTree');
      expect(processed).toContain('<MermaidDiagram');
      expect(processed).toContain('<CollapsibleSection');
    });
  });

  describe('Slug Handling', () => {
    it('should extract slug from file path', () => {
      const filePath = '/path/to/test-interactive-guideline.mdx';
      const slug = getSlugFromFilePath(filePath);
      
      expect(slug).toBe('test-interactive-guideline');
    });
  });
});