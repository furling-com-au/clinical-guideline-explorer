'use client';

import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rectangular' | 'circular' | 'card' | 'diagram' | 'guideline';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'none';
}

/**
 * Skeleton component for loading states
 * 
 * @param className - Additional CSS classes
 * @param variant - Type of skeleton (text, rectangular, circular, card, diagram, guideline)
 * @param width - Width of the skeleton
 * @param height - Height of the skeleton
 * @param animation - Animation type (pulse, wave, none)
 */
export function Skeleton({
  className,
  variant = 'text',
  width,
  height,
  animation = 'pulse',
}: SkeletonProps): React.ReactElement {
  // Base styles for all skeletons
  const baseStyles = 'bg-surface-200 rounded';
  
  // Animation styles
  const animationStyles = {
    pulse: 'animate-pulse',
    wave: 'animate-shimmer',
    none: '',
  };
  
  // Variant-specific styles
  const variantStyles = {
    text: 'h-4 w-full',
    rectangular: 'h-24 w-full',
    circular: 'rounded-full h-12 w-12',
    card: 'h-48 w-full rounded-lg',
    diagram: 'h-64 w-full rounded-lg',
    guideline: '', // Complex guideline skeleton handled separately
  };
  
  // Custom inline styles for width and height
  const inlineStyles = {
    width: width !== undefined ? (typeof width === 'number' ? `${width}px` : width) : undefined,
    height: height !== undefined ? (typeof height === 'number' ? `${height}px` : height) : undefined,
  };
  
  // Add test attributes for testing
  const testProps = {
    'data-testid': 'skeleton',
    'data-variant': variant,
    'data-animation': animation,
  };
  
  // For guideline variant, return a more complex skeleton
  if (variant === 'guideline') {
    return (
      <div data-testid="guideline-skeleton" className={cn('space-y-6', animationStyles[animation], className)}>
        {/* Header skeleton */}
        <div className="space-y-2">
          <div className={`${baseStyles} h-8 w-3/4`} data-testid="skeleton"></div>
          <div className={`${baseStyles} h-4 w-1/2`} data-testid="skeleton"></div>
        </div>
        
        {/* Content skeleton */}
        <div className="space-y-4">
          <div className={`${baseStyles} h-4 w-full`} data-testid="skeleton"></div>
          <div className={`${baseStyles} h-4 w-full`} data-testid="skeleton"></div>
          <div className={`${baseStyles} h-4 w-3/4`} data-testid="skeleton"></div>
        </div>
        
        {/* Section skeleton */}
        <div className="space-y-2">
          <div className={`${baseStyles} h-6 w-1/3`} data-testid="skeleton"></div>
          <div className={`${baseStyles} h-4 w-full`} data-testid="skeleton"></div>
          <div className={`${baseStyles} h-4 w-full`} data-testid="skeleton"></div>
          <div className={`${baseStyles} h-4 w-2/3`} data-testid="skeleton"></div>
        </div>
        
        {/* Interactive component skeleton */}
        <div className={`${baseStyles} h-40 w-full rounded-lg`} data-testid="skeleton"></div>
        
        {/* Another section */}
        <div className="space-y-2">
          <div className={`${baseStyles} h-6 w-1/4`} data-testid="skeleton"></div>
          <div className={`${baseStyles} h-4 w-full`} data-testid="skeleton"></div>
          <div className={`${baseStyles} h-4 w-full`} data-testid="skeleton"></div>
        </div>
      </div>
    );
  }
  
  return (
    <div
      className={cn(
        baseStyles,
        variantStyles[variant],
        animationStyles[animation],
        className
      )}
      style={inlineStyles}
      aria-hidden="true"
      {...testProps}
    />
  );
}

/**
 * Skeleton for a guideline card
 */
export function GuidelineCardSkeleton({ className }: { className?: string }): React.ReactElement {
  return (
    <div data-testid="guideline-card-skeleton" className={cn('p-4 border rounded-lg shadow-card bg-white', className)}>
      <div className="space-y-3">
        <Skeleton variant="text" className="h-6 w-3/4" />
        <Skeleton variant="text" className="h-4 w-full" />
        <Skeleton variant="text" className="h-4 w-full" />
        <div className="flex flex-wrap gap-2 mt-4">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton for a table of contents
 */
export function TableOfContentsSkeleton({ className }: { className?: string }): React.ReactElement {
  return (
    <div className={cn('space-y-3', className)}>
      <Skeleton variant="text" className="h-5 w-1/2" />
      <Skeleton variant="text" className="h-4 w-3/4 ml-2" />
      <Skeleton variant="text" className="h-4 w-2/3 ml-2" />
      <Skeleton variant="text" className="h-4 w-1/2 ml-2" />
      <Skeleton variant="text" className="h-5 w-1/3" />
      <Skeleton variant="text" className="h-4 w-3/5 ml-2" />
      <Skeleton variant="text" className="h-4 w-2/3 ml-2" />
    </div>
  );
}

/**
 * Skeleton for a diagram
 */
export function DiagramSkeleton({ className }: { className?: string }): React.ReactElement {
  return (
    <div data-testid="diagram-skeleton" className={cn('p-4 border rounded-lg bg-surface-50', className)}>
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center space-y-2">
          <svg 
            className="w-10 h-10 text-surface-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" 
            />
          </svg>
          <Skeleton variant="text" className="h-4 w-32" />
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton for a calculator component
 */
export function CalculatorSkeleton({ className }: { className?: string }): React.ReactElement {
  return (
    <div data-testid="calculator-skeleton" className={cn('p-4 border rounded-lg bg-white', className)}>
      <Skeleton variant="text" className="h-6 w-1/3 mb-4" />
      <div className="space-y-4">
        <div className="space-y-2">
          <Skeleton variant="text" className="h-4 w-1/4" />
          <Skeleton variant="rectangular" className="h-10 w-full rounded" />
        </div>
        <div className="space-y-2">
          <Skeleton variant="text" className="h-4 w-1/3" />
          <Skeleton variant="rectangular" className="h-10 w-full rounded" />
        </div>
        <Skeleton variant="rectangular" className="h-12 w-full rounded" />
      </div>
    </div>
  );
}

/**
 * Skeleton for a checklist component
 */
export function ChecklistSkeleton({ className }: { className?: string }): React.ReactElement {
  return (
    <div data-testid="checklist-skeleton" className={cn('p-4 border rounded-lg bg-white', className)}>
      <Skeleton variant="text" className="h-6 w-1/3 mb-4" />
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center space-x-3">
            <Skeleton variant="circular" className="h-5 w-5" />
            <Skeleton variant="text" className="h-4 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Skeleton for a decision tree component
 */
export function DecisionTreeSkeleton({ className }: { className?: string }): React.ReactElement {
  return (
    <div data-testid="decision-tree-skeleton" className={cn('p-4 border rounded-lg bg-white', className)}>
      <Skeleton variant="text" className="h-6 w-1/3 mb-4" />
      <div className="space-y-4">
        <Skeleton variant="rectangular" className="h-16 w-full rounded" />
        <div className="flex justify-center space-x-4">
          <Skeleton variant="rectangular" className="h-10 w-1/3 rounded" />
          <Skeleton variant="rectangular" className="h-10 w-1/3 rounded" />
        </div>
      </div>
    </div>
  );
}