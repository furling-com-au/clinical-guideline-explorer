import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { CollapsibleSection } from '../CollapsibleSection';
import { ErrorBoundary } from '../ErrorBoundary';
import { Skeleton, GuidelineCardSkeleton } from '../Skeleton';
import TagFilter from '../TagFilter';
import { ClientSideSearch } from '../ClientSideSearch';

// Increase timeout for all tests in this file
jest.setTimeout(30000);

// Mock components used by ClientSideSearch
jest.mock('@/components/ui/SearchBar', () => ({
  __esModule: true,
  default: ({ onSearch }: { onSearch: (query: string) => void }) => (
    <div data-testid="search-bar">
      <label htmlFor="search-input">Search</label>
      <input 
        id="search-input"
        data-testid="search-input" 
        aria-label="Search guidelines"
        onChange={(e) => onSearch(e.target.value)} 
      />
    </div>
  ),
}));

jest.mock('@/components/ui/GuidelineCard', () => ({
  __esModule: true,
  default: ({ title }: { title: string }) => (
    <div data-testid="guideline-card">{title}</div>
  ),
}));

describe('UI Components Accessibility', () => {
  describe('CollapsibleSection Component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <CollapsibleSection title="Test Section">
          <p>Test content</p>
        </CollapsibleSection>
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations when expanded', async () => {
      const { container } = render(
        <CollapsibleSection title="Test Section" defaultExpanded={true}>
          <p>Test content</p>
        </CollapsibleSection>
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('ErrorBoundary Component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <ErrorBoundary>
          <div>Test content</div>
        </ErrorBoundary>
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations with custom fallback', async () => {
      const { container } = render(
        <ErrorBoundary fallback={<div>Custom error message</div>}>
          <div>Test content</div>
        </ErrorBoundary>
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('Skeleton Component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <Skeleton />
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations with different variants', async () => {
      const { container } = render(
        <>
          <Skeleton variant="rectangular" />
          <Skeleton variant="circular" />
          <Skeleton variant="card" />
          <Skeleton variant="guideline" />
          <GuidelineCardSkeleton />
        </>
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('TagFilter Component', () => {
    const mockTags = ['Emergency', 'Pediatrics', 'General'];
    
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <TagFilter 
          tags={mockTags} 
          selectedTags={[]} 
          onTagSelect={jest.fn()} 
        />
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations with selected tags', async () => {
      const { container } = render(
        <TagFilter 
          tags={mockTags} 
          selectedTags={['Emergency']} 
          onTagSelect={jest.fn()} 
        />
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('ClientSideSearch Component', () => {
    const mockGuidelines = [
      {
        slug: 'febrile-child',
        title: 'Febrile Child',
        summary: 'Assessment and management of fever in pediatric patients',
        tags: ['Pediatrics', 'Emergency'],
        category: 'Pediatrics',
        lastUpdated: '2024-01-01',
        version: '1.0',
      },
      {
        slug: 'asthma',
        title: 'Asthma Management',
        summary: 'Guidelines for managing asthma in adults and children',
        tags: ['Respiratory', 'Emergency'],
        category: 'Respiratory',
        lastUpdated: '2024-02-15',
        version: '1.0',
      },
    ];

    const mockTags = ['Pediatrics', 'Emergency', 'Respiratory'];

    it('should have no accessibility violations', async () => {
      const { container } = render(
        <ClientSideSearch 
          initialGuidelines={mockGuidelines} 
          allTags={mockTags} 
        />
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
});