import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import GuidelineCard from '../GuidelineCard';

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockLink({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) {
    return <a href={href} className={className}>{children}</a>;
  };
});

// Mock getCategoryColor
jest.mock('@/lib/utils', () => ({
  getCategoryColor: (category: string) => {
    const lower = category.toLowerCase();
    if (lower === 'emergency') {
      return {
        bg: 'bg-amber-50',
        border: 'border-amber-300',
        text: 'text-amber-800',
        dot: 'bg-amber-500',
        badge: 'bg-amber-100 text-amber-800',
        hoverBg: 'hover:bg-amber-50/60',
      };
    }
    return {
      bg: 'bg-surface-50',
      border: 'border-surface-300',
      text: 'text-surface-800',
      dot: 'bg-surface-500',
      badge: 'bg-surface-100 text-surface-800',
      hoverBg: 'hover:bg-surface-50/60',
    };
  },
}));

describe('GuidelineCard', () => {
  const defaultProps = {
    slug: 'test-guideline',
    title: 'Test Guideline',
    summary: 'This is a test guideline summary that describes the content.',
    tags: ['Fever', 'Pediatrics'],
    lastUpdated: '2024-01-15',
    category: 'Emergency'
  };

  it('renders with all required props', () => {
    render(<GuidelineCard {...defaultProps} />);

    expect(screen.getByText('Test Guideline')).toBeInTheDocument();
    expect(screen.getByText('This is a test guideline summary that describes the content.')).toBeInTheDocument();
    expect(screen.getByText('Fever')).toBeInTheDocument();
    expect(screen.getByText('Pediatrics')).toBeInTheDocument();
  });

  it('creates correct link to guideline page', () => {
    render(<GuidelineCard {...defaultProps} />);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/guidelines/test-guideline');
  });

  it('displays category dot when category is provided', () => {
    const { container } = render(<GuidelineCard {...defaultProps} />);

    // Category is now a colored dot, not a text badge
    const dot = container.querySelector('.w-2\\.5.h-2\\.5.rounded-full');
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveClass('bg-amber-500');
  });

  it('does not display category dot when not provided', () => {
    const propsWithoutCategory = { ...defaultProps };
    delete propsWithoutCategory.category;

    const { container } = render(<GuidelineCard {...propsWithoutCategory} />);

    // Should not have the category dot
    const dot = container.querySelector('.w-2\\.5.h-2\\.5.rounded-full');
    expect(dot).not.toBeInTheDocument();
    expect(screen.getByText('Fever')).toBeInTheDocument();
    expect(screen.getByText('Pediatrics')).toBeInTheDocument();
  });

  it('displays formatted last updated date', () => {
    render(<GuidelineCard {...defaultProps} />);

    expect(screen.getByText(/Updated/)).toBeInTheDocument();
  });

  it('does not display last updated when not provided', () => {
    const propsWithoutDate = { ...defaultProps };
    delete propsWithoutDate.lastUpdated;

    render(<GuidelineCard {...propsWithoutDate} />);

    expect(screen.queryByText(/Updated/)).not.toBeInTheDocument();
  });

  it('displays up to 3 tags with overflow indicator', () => {
    const propsWithManyTags = {
      ...defaultProps,
      tags: ['Fever', 'Pediatrics', 'Critical', 'Urgent', 'Assessment']
    };

    render(<GuidelineCard {...propsWithManyTags} />);

    expect(screen.getByText('Fever')).toBeInTheDocument();
    expect(screen.getByText('Pediatrics')).toBeInTheDocument();
    expect(screen.getByText('Critical')).toBeInTheDocument();
    expect(screen.getByText('+2 more')).toBeInTheDocument();
    expect(screen.queryByText('Urgent')).not.toBeInTheDocument();
  });

  it('displays all tags when 3 or fewer', () => {
    render(<GuidelineCard {...defaultProps} />);

    expect(screen.getByText('Fever')).toBeInTheDocument();
    expect(screen.getByText('Pediatrics')).toBeInTheDocument();
    expect(screen.queryByText(/\+\d+ more/)).not.toBeInTheDocument();
  });

  it('handles empty tags array', () => {
    const propsWithoutTags = {
      ...defaultProps,
      tags: []
    };

    render(<GuidelineCard {...propsWithoutTags} />);

    expect(screen.getByText('Test Guideline')).toBeInTheDocument();
    expect(screen.getByText('This is a test guideline summary that describes the content.')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<GuidelineCard {...defaultProps} className="custom-class" />);

    const cardContainer = screen.getByText('Test Guideline').closest('div')?.parentElement?.parentElement;
    expect(cardContainer).toHaveClass('custom-class');
  });

  it('has responsive design classes', () => {
    render(<GuidelineCard {...defaultProps} />);

    const cardContainer = screen.getByText('Test Guideline').closest('div')?.parentElement?.parentElement;
    expect(cardContainer).toHaveClass('rounded-lg', 'border', 'shadow-card', 'border-l-4');
  });

  it('has proper hover effects', () => {
    render(<GuidelineCard {...defaultProps} />);

    const title = screen.getByText('Test Guideline');
    const link = screen.getByRole('link');

    expect(title).toHaveClass('group-hover:text-primary-700');
    expect(link).toHaveClass('group');
  });

  it('truncates long content with line-clamp classes', () => {
    const propsWithLongContent = {
      ...defaultProps,
      title: 'This is a very long title that should be truncated when it exceeds the available space',
      summary: 'This is a very long summary that should be truncated when it exceeds the available space and continues for multiple lines to test the line clamping functionality.'
    };

    render(<GuidelineCard {...propsWithLongContent} />);

    const title = screen.getByText(propsWithLongContent.title);
    const summary = screen.getByText(propsWithLongContent.summary);

    expect(title).toHaveClass('line-clamp-2');
    expect(summary).toHaveClass('line-clamp-3');
  });
});
