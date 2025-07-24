import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ClientSideSearch } from '../ClientSideSearch';

// Mock the child components
jest.mock('@/components/ui/SearchBar', () => ({
  __esModule: true,
  default: ({ onSearch }: { onSearch: (query: string) => void }) => (
    <div data-testid="search-bar">
      <input 
        data-testid="search-input" 
        onChange={(e) => onSearch(e.target.value)} 
      />
    </div>
  ),
}));

jest.mock('@/components/ui/TagFilter', () => ({
  __esModule: true,
  default: ({ 
    tags, 
    selectedTags, 
    onTagSelect 
  }: { 
    tags: string[], 
    selectedTags: string[], 
    onTagSelect: (tag: string) => void 
  }) => (
    <div data-testid="tag-filter">
      {tags.map(tag => (
        <button 
          key={tag} 
          data-testid={`tag-${tag}`}
          data-selected={selectedTags.includes(tag)}
          onClick={() => onTagSelect(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  ),
}));

jest.mock('@/components/ui/GuidelineCard', () => ({
  __esModule: true,
  default: ({ title }: { title: string }) => (
    <div data-testid="guideline-card">{title}</div>
  ),
}));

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

  it('renders all guidelines initially', () => {
    render(
      <ClientSideSearch 
        initialGuidelines={mockGuidelines} 
        allTags={mockTags} 
      />
    );

    // Should render all guideline cards
    const guidelineCards = screen.getAllByTestId('guideline-card');
    expect(guidelineCards).toHaveLength(2);
    expect(guidelineCards[0]).toHaveTextContent('Febrile Child');
    expect(guidelineCards[1]).toHaveTextContent('Asthma Management');
  });

  it('filters guidelines when a tag is selected', () => {
    render(
      <ClientSideSearch 
        initialGuidelines={mockGuidelines} 
        allTags={mockTags} 
      />
    );

    // Click on the Respiratory tag
    fireEvent.click(screen.getByTestId('tag-Respiratory'));

    // Should only show the Asthma guideline
    const guidelineCards = screen.getAllByTestId('guideline-card');
    expect(guidelineCards).toHaveLength(1);
    expect(guidelineCards[0]).toHaveTextContent('Asthma Management');
  });

  it('filters guidelines when search is performed', () => {
    render(
      <ClientSideSearch 
        initialGuidelines={mockGuidelines} 
        allTags={mockTags} 
      />
    );

    // Search for "fever"
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'fever' } });

    // Should only show the Febrile Child guideline
    const guidelineCards = screen.getAllByTestId('guideline-card');
    expect(guidelineCards).toHaveLength(1);
    expect(guidelineCards[0]).toHaveTextContent('Febrile Child');
  });

  it('shows "no guidelines" message when no results match', () => {
    render(
      <ClientSideSearch 
        initialGuidelines={mockGuidelines} 
        allTags={mockTags} 
      />
    );

    // Search for something that doesn't exist
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'nonexistent' } });

    // Should show no results message
    expect(screen.queryByTestId('guideline-card')).not.toBeInTheDocument();
    expect(screen.getByText('No guidelines found matching your criteria.')).toBeInTheDocument();
  });

  it('clears filters when clear button is clicked', () => {
    render(
      <ClientSideSearch 
        initialGuidelines={mockGuidelines} 
        allTags={mockTags} 
      />
    );

    // Search for something that doesn't exist
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'nonexistent' } });
    
    // Should show no results message
    expect(screen.queryByTestId('guideline-card')).not.toBeInTheDocument();
    
    // Click clear filters button
    fireEvent.click(screen.getByText('Clear filters'));
    
    // Should show all guidelines again
    const guidelineCards = screen.getAllByTestId('guideline-card');
    expect(guidelineCards).toHaveLength(2);
  });
});