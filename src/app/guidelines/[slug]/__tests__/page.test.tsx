import React from 'react';
import { render, screen } from '@testing-library/react';
import GuidelinePage, { generateStaticParams, generateMetadata } from '../page';
import * as guidelinesModule from '@/lib/guidelines';

// Mock the guidelines module
jest.mock('@/lib/guidelines', () => ({
  getGuidelineBySlug: jest.fn(),
  getAllGuidelines: jest.fn(),
}));

// Mock next/navigation
jest.mock('next/navigation', () => ({
  notFound: jest.fn(),
}));

// Mock MDX Remote
jest.mock('next-mdx-remote/rsc', () => ({
  MDXRemote: ({ source }: { source: string }) => (
    <div data-testid="mdx-content">{source}</div>
  ),
}));

// Mock GuidelineLayout
jest.mock('@/components/layout/GuidelineLayout', () => ({
  __esModule: true,
  GuidelineLayout: ({ children, guideline }: { children: React.ReactNode, guideline: any }) => (
    <div data-testid="guideline-layout" data-guideline-title={guideline.frontmatter.title}>
      {children}
    </div>
  ),
}));

// Mock interactive components
jest.mock('@/components/interactive', () => ({
  Calculator: () => <div>Calculator Mock</div>,
  Checklist: () => <div>Checklist Mock</div>,
  DecisionTree: () => <div>DecisionTree Mock</div>,
  MermaidDiagram: () => <div>MermaidDiagram Mock</div>,
  MermaidDiagramInline: () => <div>MermaidDiagramInline Mock</div>,
  MermaidInitializer: () => null,
  SimpleMermaidTest: () => <div>SimpleMermaidTest Mock</div>
}));

// Mock UI components
jest.mock('@/components/ui/CollapsibleSection', () => ({
  CollapsibleSection: ({ children }: { children: React.ReactNode }) => <div>{children}</div>
}));

jest.mock('@/components/ui/Table', () => ({
  Table: () => <div>Table Mock</div>
}));

describe('Guideline Page', () => {
  const mockGuideline = {
    slug: 'febrile-child',
    frontmatter: {
      title: 'Febrile Child Assessment and Management',
      summary: 'A guideline for managing febrile children',
      tags: ['pediatrics', 'fever'],
      category: 'Pediatrics',
      lastUpdated: '2024-01-01',
      version: '1.0',
    },
    content: '# Febrile Child Assessment and Management\n\nContent here...',
    tableOfContents: [
      {
        id: 'febrile-child-assessment-and-management',
        title: 'Febrile Child Assessment and Management',
        level: 1,
      }
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (guidelinesModule.getGuidelineBySlug as jest.Mock).mockResolvedValue(mockGuideline);
    (guidelinesModule.getAllGuidelines as jest.Mock).mockResolvedValue([
      { slug: 'febrile-child' },
      { slug: 'asthma' },
    ]);
  });

  it('renders guideline page with correct content', async () => {
    const params = { slug: 'febrile-child' };
    const GuidelinePageComponent = await GuidelinePage({ params: Promise.resolve(params) });
    render(GuidelinePageComponent);
    
    expect(guidelinesModule.getGuidelineBySlug).toHaveBeenCalledWith('febrile-child');
    expect(screen.getByTestId('guideline-layout')).toHaveAttribute(
      'data-guideline-title', 
      'Febrile Child Assessment and Management'
    );
    expect(screen.getByTestId('mdx-content')).toHaveTextContent('# Febrile Child Assessment and Management');
  });

  it('calls notFound when guideline is not found', async () => {
    const notFound = require('next/navigation').notFound;
    (guidelinesModule.getGuidelineBySlug as jest.Mock).mockResolvedValue(null);
    
    const params = { slug: 'non-existent' };
    await GuidelinePage({ params: Promise.resolve(params) });
    
    expect(notFound).toHaveBeenCalled();
  });

  it('calls notFound when an error occurs', async () => {
    const notFound = require('next/navigation').notFound;
    (guidelinesModule.getGuidelineBySlug as jest.Mock).mockRejectedValue(new Error('Test error'));
    
    const params = { slug: 'febrile-child' };
    await GuidelinePage({ params: Promise.resolve(params) });
    
    expect(notFound).toHaveBeenCalled();
  });

  it('generates static params for all guidelines', async () => {
    const params = await generateStaticParams();
    
    expect(params).toEqual([
      { slug: 'febrile-child' },
      { slug: 'asthma' },
    ]);
  });

  it('generates metadata for guideline page', async () => {
    const params = { slug: 'febrile-child' };
    const metadata = await generateMetadata({ params: Promise.resolve(params) });
    
    expect(metadata).toEqual({
      title: 'Febrile Child Assessment and Management | Clinical Guidelines',
      description: 'A guideline for managing febrile children',
      keywords: 'pediatrics, fever',
      openGraph: {
        title: 'Febrile Child Assessment and Management',
        description: 'A guideline for managing febrile children',
        type: 'article',
        publishedTime: '2024-01-01',
        tags: ['pediatrics', 'fever'],
      },
    });
  });

  it('generates fallback metadata when guideline is not found', async () => {
    (guidelinesModule.getGuidelineBySlug as jest.Mock).mockResolvedValue(null);
    
    const params = { slug: 'non-existent' };
    const metadata = await generateMetadata({ params: Promise.resolve(params) });
    
    expect(metadata).toEqual({
      title: 'Guideline Not Found',
      description: 'The requested clinical guideline could not be found.',
    });
  });

  it('generates fallback metadata when an error occurs', async () => {
    (guidelinesModule.getGuidelineBySlug as jest.Mock).mockRejectedValue(new Error('Test error'));
    
    const params = { slug: 'febrile-child' };
    const metadata = await generateMetadata({ params: Promise.resolve(params) });
    
    expect(metadata).toEqual({
      title: 'Clinical Guidelines',
      description: 'Interactive clinical guidelines for healthcare professionals.',
    });
  });
});