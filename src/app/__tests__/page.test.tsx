import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../page';
import * as guidelinesModule from '@/lib/guidelines';

// Mock the guidelines module
jest.mock('@/lib/guidelines', () => ({
  getAllGuidelines: jest.fn(),
  getGuidelineTags: jest.fn(),
}));

// Mock the client components
jest.mock('@/components/ui/ClientSideSearch', () => ({
  __esModule: true,
  ClientSideSearch: ({ initialGuidelines, allTags }: { initialGuidelines: { slug: string }[]; allTags: string[] }) => (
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

  beforeEach(() => {
    jest.clearAllMocks();
    (guidelinesModule.getAllGuidelines as jest.Mock).mockResolvedValue(mockGuidelines);
    (guidelinesModule.getGuidelineTags as jest.Mock).mockResolvedValue(mockTags);
  });

  it('renders the home page with correct title and description', async () => {
    const HomeComponent = await Home();
    render(HomeComponent);

    expect(screen.getByText(/Learn Clinical Guidelines,/)).toBeInTheDocument();
    expect(screen.getByText('Interactively')).toBeInTheDocument();
    expect(screen.getByText(/Practice-ready guidelines with built-in calculators, decision trees/)).toBeInTheDocument();
  });

  it('renders the development banner', async () => {
    const HomeComponent = await Home();
    render(HomeComponent);

    expect(screen.getByText(/In development — not for clinical decision making/)).toBeInTheDocument();
  });

  it('renders the feature highlight cards', async () => {
    const HomeComponent = await Home();
    render(HomeComponent);

    expect(screen.getByText('Risk Calculators')).toBeInTheDocument();
    expect(screen.getByText('Decision Trees')).toBeInTheDocument();
    expect(screen.getByText('Checklists')).toBeInTheDocument();
  });
});
