import React from 'react';
import { render, screen } from '@testing-library/react';
import {
  Skeleton,
  GuidelineCardSkeleton,
  TableOfContentsSkeleton,
  DiagramSkeleton,
  CalculatorSkeleton,
  ChecklistSkeleton,
  DecisionTreeSkeleton
} from '../Skeleton';

describe('Skeleton', () => {
  test('renders with default props', () => {
    render(<Skeleton />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveClass('bg-surface-200', 'rounded', 'h-4', 'w-full', 'animate-pulse');
  });

  test('renders with custom className', () => {
    render(<Skeleton className="custom-class" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('custom-class');
  });

  test('renders with different variants', () => {
    const { rerender } = render(<Skeleton variant="rectangular" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('h-24', 'w-full');

    rerender(<Skeleton variant="circular" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('rounded-full', 'h-12', 'w-12');

    rerender(<Skeleton variant="card" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('h-48', 'w-full', 'rounded-lg');
  });

  test('renders with custom dimensions', () => {
    render(<Skeleton width={100} height={50} />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveStyle({ width: '100px', height: '50px' });
  });

  test('renders with string dimensions', () => {
    render(<Skeleton width="50%" height="10rem" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveStyle({ width: '50%', height: '10rem' });
  });

  test('renders with different animations', () => {
    const { rerender } = render(<Skeleton animation="pulse" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('animate-pulse');

    rerender(<Skeleton animation="wave" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('animate-shimmer');

    rerender(<Skeleton animation="none" />);
    expect(screen.getByTestId('skeleton')).not.toHaveClass('animate-pulse');
    expect(screen.getByTestId('skeleton')).not.toHaveClass('animate-shimmer');
  });

  test('renders guideline variant with multiple elements', () => {
    render(<Skeleton variant="guideline" />);
    const skeletons = screen.getAllByTestId('skeleton');
    expect(skeletons.length).toBeGreaterThan(0);
  });
});

describe('Specialized Skeleton Components', () => {
  test('renders GuidelineCardSkeleton', () => {
    render(<GuidelineCardSkeleton />);
    const container = screen.getByTestId('guideline-card-skeleton');
    expect(container).toHaveClass('p-4', 'border', 'rounded-lg', 'shadow-card');
  });

  test('renders TableOfContentsSkeleton', () => {
    render(<TableOfContentsSkeleton />);
    const skeletons = screen.getAllByRole('generic', { hidden: true });
    expect(skeletons.length).toBeGreaterThan(1);
  });

  test('renders DiagramSkeleton', () => {
    render(<DiagramSkeleton />);
    const container = screen.getByTestId('diagram-skeleton');
    expect(container).toHaveClass('p-4', 'border', 'rounded-lg', 'bg-surface-50');
  });

  test('renders CalculatorSkeleton', () => {
    render(<CalculatorSkeleton />);
    const container = screen.getByTestId('calculator-skeleton');
    expect(container).toHaveClass('p-4', 'border', 'rounded-lg');
  });

  test('renders ChecklistSkeleton', () => {
    render(<ChecklistSkeleton />);
    const container = screen.getByTestId('checklist-skeleton');
    expect(container).toHaveClass('p-4', 'border', 'rounded-lg');
  });

  test('renders DecisionTreeSkeleton', () => {
    render(<DecisionTreeSkeleton />);
    const container = screen.getByTestId('decision-tree-skeleton');
    expect(container).toHaveClass('p-4', 'border', 'rounded-lg');
  });
});
