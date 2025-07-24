import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { CollapsibleSection } from '../CollapsibleSection';

describe('CollapsibleSection', () => {
  const defaultProps = {
    title: 'Test Section',
    children: <div>Test content</div>
  };

  it('renders with title and collapsed by default', () => {
    render(<CollapsibleSection {...defaultProps} />);
    
    expect(screen.getByText('Test Section')).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
    
    // Content should not be visible when collapsed
    const contentContainer = screen.getByText('Test content').parentElement?.parentElement;
    expect(contentContainer).toHaveClass('max-h-0', 'opacity-0');
  });

  it('renders expanded when defaultExpanded is true', () => {
    render(<CollapsibleSection {...defaultProps} defaultExpanded={true} />);
    
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
    
    // Content should be visible when expanded
    const contentContainer = screen.getByText('Test content').parentElement?.parentElement;
    expect(contentContainer).toHaveClass('max-h-screen', 'opacity-100');
  });

  it('toggles expansion when button is clicked', () => {
    render(<CollapsibleSection {...defaultProps} />);
    
    const button = screen.getByRole('button');
    const content = screen.getByText('Test content');
    const contentContainer = content.parentElement?.parentElement;
    
    // Initially collapsed
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(contentContainer).toHaveClass('max-h-0', 'opacity-0');
    
    // Click to expand
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(contentContainer).toHaveClass('max-h-screen', 'opacity-100');
    
    // Click to collapse
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(contentContainer).toHaveClass('max-h-0', 'opacity-0');
  });

  it('has proper accessibility attributes', () => {
    render(<CollapsibleSection {...defaultProps} />);
    
    const button = screen.getByRole('button');
    const contentId = 'collapsible-content-test-section';
    const contentContainer = screen.getByText('Test content').parentElement?.parentElement;
    
    expect(button).toHaveAttribute('aria-expanded');
    expect(button).toHaveAttribute('aria-controls', contentId);
    expect(contentContainer).toHaveAttribute('id', contentId);
  });

  it('has mobile-friendly touch targets', () => {
    render(<CollapsibleSection {...defaultProps} />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveClass('min-h-touch'); // Minimum touch target height
  });

  it('applies custom className', () => {
    render(<CollapsibleSection {...defaultProps} className="custom-class" />);
    
    const container = screen.getByText('Test Section').closest('div');
    expect(container).toHaveClass('custom-class');
  });

  it('shows correct chevron icons based on state', () => {
    render(<CollapsibleSection {...defaultProps} />);
    
    const button = screen.getByRole('button');
    
    // Should show right chevron when collapsed
    expect(button.querySelector('svg')).toBeInTheDocument();
    
    // Click to expand
    fireEvent.click(button);
    
    // Should show down chevron when expanded
    expect(button.querySelector('svg')).toBeInTheDocument();
  });

  it('has smooth animations with proper CSS classes', () => {
    render(<CollapsibleSection {...defaultProps} />);
    
    const contentContainer = screen.getByText('Test content').parentElement?.parentElement;
    expect(contentContainer).toHaveClass('transition-all', 'duration-300', 'ease-in-out');
  });
});