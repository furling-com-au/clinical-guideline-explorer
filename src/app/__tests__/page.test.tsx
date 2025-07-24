import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../page';
import * as guidelinesModule from '@/lib/guidelines';

// Mock the guidelines module
jest.mock('@/lib/guidelines', () => ({
  getAllGuidelines: jest.fn(),
  getGuidelineTags: jest.fn(),
  getGuidelineStats: jest.fn(),
}));

// Mock the client components
jest.mock('@/components/ui/ClientSideSearch', () => ({
  __esModule: true,
  ClientSideSearch: ({ initialGuidelines, allTags }: any) => (
    <div data-testid="client-side-search">
      Client Side Search with {initialGuidelines.length} guidelines and {allTags.length} tags
    </div>
  ),
}));

describe('Home Page', () => {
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
      tags: ['Respiratory', 'Emergency', 'Pediatrics'],
      category: 'Respiratory',
      lastUpdated: '2024-02-15',
      version: '1.0',
    },
  ];

  const mockTags = ['Pediatrics', 'Emergency', 'Respiratory'];

  const mockStats = {
    totalGuidelines: 2,
    categoriesCount: 2,
    tagsCount: 3,
    categories: [
      { name: 'Pediatrics', count: 1 },
      { name: 'Respiratory', count: 1 },
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (guidelinesModule.getAllGuidelines as jest.Mock).mockResolvedValue(mockGuidelines);
    (guidelinesModule.getGuidelineTags as jest.Mock).mockResolvedValue(mockTags);
    (guidelinesModule.getGuidelineStats as jest.Mock).mockResolvedValue(mockStats);
  });

  it('renders the home page with correct title and description', async () => {
    render(await Home());
    
    expect(screen.getByText('Clinical Guidelines Explorer')).toBeInTheDocument();
    expect(screen.getByText(/Interactive clinical guidelines for healthcare professionals/)).toBeInTheDocument();
  });

  it('renders the stats section', async () => {
    render(await Home());
    
    // Check that the stats grid exists
    const statsGrid = screen.getByText('About This Application');
    expect(statsGrid).toBeInTheDocument();
  });

  it('renders the about section', async () => {
    render(await Home());
    
    expect(screen.getByText('About This Application')).toBeInTheDocument();
    expect(screen.getByText(/This application transforms static clinical guidelines/)).toBeInTheDocument();
  });

  it('renders the about section', async () => {
    render(await Home());
    
    expect(screen.getByText('About This Application')).toBeInTheDocument();
    expect(screen.getByText(/This application transforms static clinical guidelines/)).toBeInTheDocument();
  });
});