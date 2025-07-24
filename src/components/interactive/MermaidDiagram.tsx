'use client';

import { useEffect, useRef, useState } from 'react';
import { withErrorBoundary } from '@/components/ui/ErrorBoundary';
import { DiagramSkeleton } from '@/components/ui/Skeleton';

interface MermaidDiagramProps {
  chart: string;
  className?: string;
  id?: string;
}

function MermaidDiagramComponent({ chart, className = '' }: MermaidDiagramProps): React.ReactElement {
  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Set isClient to true when component mounts on client
  useEffect(() => {
    setIsClient(true);
    setIsLoading(false);
  }, []);

  // Initialize mermaid when component mounts
  useEffect(() => {
    if (!isClient || !chart.trim()) return;

    // Import mermaid on the client side
    import('mermaid').then((mermaid) => {
      try {
        mermaid.default.initialize({
          startOnLoad: true,
          theme: 'default',
          securityLevel: 'loose',
        });
        
        // Process the diagram
        try {
          mermaid.default.contentLoaded();
        } catch (renderError) {
          console.error('Error processing diagram:', renderError);
          setError(
            renderError instanceof Error 
              ? `Diagram syntax error: ${renderError.message}` 
              : 'Failed to render diagram. Please check the syntax.'
          );
        }
      } catch (error) {
        console.error('Error initializing Mermaid:', error);
        setError('Failed to initialize diagram renderer');
      }
    });
  }, [chart, isClient]);

  if (isClient && isLoading) {
    return <DiagramSkeleton className={className} />;
  }

  if (error) {
    return (
      <div className={`p-4 bg-red-50 border border-red-200 rounded-lg ${className}`}>
        <div className="flex items-start space-x-2">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-[500] text-red-800">Diagram Error</h3>
            <p className="mt-1 text-sm text-red-700">{error}</p>
            <details className="mt-2">
              <summary className="text-sm text-red-600 cursor-pointer hover:text-red-800">
                Show diagram source
              </summary>
              <pre className="mt-2 text-xs text-red-600 bg-red-100 p-2 rounded overflow-x-auto">
                {chart}
              </pre>
            </details>
          </div>
        </div>
      </div>
    );
  }

  if (!chart.trim()) {
    return (
      <div className={`p-4 bg-gray-50 border border-gray-200 rounded-lg ${className}`}>
        <p className="text-gray-500 text-sm">No diagram content provided</p>
      </div>
    );
  }

  return (
    <div 
      className={`overflow-x-auto rounded-lg border border-gray-200 p-2 sm:p-4 bg-white ${className}`}
      style={{
        // Ensure proper scrolling on mobile for wide diagrams
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'thin',
        msOverflowStyle: 'none',
      }}
    >
      <pre 
        className="mermaid"
        suppressHydrationWarning
      >
        {chart}
      </pre>
      
      {/* Mobile hint for scrollable diagrams */}
      <div className="mt-2 text-center text-xs text-gray-500 sm:hidden">
        Swipe horizontally to view full diagram
      </div>
    </div>
  );
}

// Export the component wrapped with error boundary
export const MermaidDiagram = withErrorBoundary(MermaidDiagramComponent, {
  componentName: 'MermaidDiagram',
  fallback: (error) => (
    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
      <div className="flex items-start space-x-2">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h3 className="text-sm font-[500] text-red-800">Diagram Rendering Error</h3>
          <p className="mt-1 text-sm text-red-700">{error.message || 'Failed to render diagram'}</p>
          <p className="mt-2 text-xs text-red-600">
            The diagram could not be rendered. Please check the diagram syntax or try again later.
          </p>
        </div>
      </div>
    </div>
  ),
});