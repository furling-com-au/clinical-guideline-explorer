import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TagFilter from '../TagFilter';

describe('TagFilter Component', () => {
  const mockTags = ['Emergency', 'Pediatrics', 'General', 'Specialty', 'Cardiology', 'Neurology'];
  const mockSelectedTags: string[] = [];
  const mockOnTagSelect = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with tags', () => {
    render(
      <TagFilter 
        tags={mockTags} 
        selectedTags={mockSelectedTags} 
        onTagSelect={mockOnTagSelect} 
      />
    );

    // Should show only first 5 tags initially
    expect(screen.getByText('Emergency')).toBeInTheDocument();
    expect(screen.getByText('Pediatrics')).toBeInTheDocument();
    expect(screen.getByText('General')).toBeInTheDocument();
    expect(screen.getByText('Specialty')).toBeInTheDocument();
    expect(screen.getByText('Cardiology')).toBeInTheDocument();
    
    // The 6th tag should not be visible initially
    expect(screen.queryByText('Neurology')).not.toBeInTheDocument();
    
    // Should have a "Show All" button
    expect(screen.getByText('Show All')).toBeInTheDocument();
  });

  it('shows all tags when "Show All" is clicked', () => {
    render(
      <TagFilter 
        tags={mockTags} 
        selectedTags={mockSelectedTags} 
        onTagSelect={mockOnTagSelect} 
      />
    );

    // Click "Show All" button
    fireEvent.click(screen.getByText('Show All'));
    
    // Now all tags should be visible
    expect(screen.getByText('Emergency')).toBeInTheDocument();
    expect(screen.getByText('Pediatrics')).toBeInTheDocument();
    expect(screen.getByText('General')).toBeInTheDocument();
    expect(screen.getByText('Specialty')).toBeInTheDocument();
    expect(screen.getByText('Cardiology')).toBeInTheDocument();
    expect(screen.getByText('Neurology')).toBeInTheDocument();
    
    // Button should now say "Show Less"
    expect(screen.getByText('Show Less')).toBeInTheDocument();
  });

  it('calls onTagSelect when a tag is clicked', () => {
    render(
      <TagFilter 
        tags={mockTags} 
        selectedTags={mockSelectedTags} 
        onTagSelect={mockOnTagSelect} 
      />
    );

    // Click on a tag
    fireEvent.click(screen.getByText('Emergency'));
    
    // Check if onTagSelect was called with the correct tag
    expect(mockOnTagSelect).toHaveBeenCalledWith('Emergency');
  });

  it('applies selected styling to selected tags', () => {
    render(
      <TagFilter 
        tags={mockTags} 
        selectedTags={['Emergency']} 
        onTagSelect={mockOnTagSelect} 
      />
    );

    // Get the Emergency tag button
    const emergencyTag = screen.getByText('Emergency');
    
    // Check if it has the selected class (contains bg-blue-100)
    expect(emergencyTag.className).toContain('bg-blue-100');
    
    // Other tags should not have the selected class
    const pediatricsTag = screen.getByText('Pediatrics');
    expect(pediatricsTag.className).not.toContain('bg-blue-100');
  });

  it('does not show "Show All" button when there are 5 or fewer tags', () => {
    render(
      <TagFilter 
        tags={mockTags.slice(0, 5)} 
        selectedTags={mockSelectedTags} 
        onTagSelect={mockOnTagSelect} 
      />
    );

    // Should not have a "Show All" button
    expect(screen.queryByText('Show All')).not.toBeInTheDocument();
  });
});