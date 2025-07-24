'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { withErrorBoundary } from '@/components/ui/ErrorBoundary';
import { DiagramSkeleton } from '@/components/ui/Skeleton';

interface MermaidDiagramProps {
  chart: string;
  className?: string;
  id?: string;
}

function MermaidDiagramComponent({ chart, className = '', id }: MermaidDiagramProps): React.ReactElement {
  const elementRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(() => chart.trim() !== '');
  const [diagramId] = useState(() => id || `mermaid-${Math.random().toString(36).substring(2, 11)}`);

  useEffect(() => {
    // Initialize mermaid with responsive configuration
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      themeVariables: {
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif',
        fontSize: '14px',
      },
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
      },
      sequence: {
        useMaxWidth: true,
      },
      gantt: {
        useMaxWidth: true,
      },
      journey: {
        useMaxWidth: true,
      },
      timeline: {
        useMaxWidth: true,
      },
      gitGraph: {
        useMaxWidth: true,
      },
      c4: {
        useMaxWidth: true,
      },
      sankey: {
        useMaxWidth: true,
      },
      xyChart: {
        useMaxWidth: true,
      },
      requirement: {
        useMaxWidth: true,
      },
    });
  }, []);

  useEffect(() => {
    const renderDiagram = async (): Promise<void> => {
      // Handle empty chart immediately
      if (!chart.trim()) {
        setIsLoading(false);
        setError(null);
        return;
      }

      if (!elementRef.current) {
        return;
      }

      try {
        setError(null);
        setIsLoading(true);

        // Clear previous content
        elementRef.current.innerHTML = '';

        // Validate and render the diagram
        const { svg } = await mermaid.render(diagramId, chart);
        
        if (elementRef.current) {
          elementRef.current.innerHTML = svg;
          
          // Make the SVG responsive
          const svgElement = elementRef.current.querySelector('svg');
          if (svgElement) {
            svgElement.style.maxWidth = '100%';
            svgElement.style.height = 'auto';
            svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet');
            
            // Add responsive classes for mobile optimization
            svgElement.classList.add('w-full', 'h-auto');
          }
        }
      } catch (err) {
        console.error('Mermaid rendering error:', err);
        setError(
          err instanceof Error 
            ? `Diagram syntax error: ${err.message}` 
            : 'Failed to render diagram. Please check the syntax.'
        );
      } finally {
        setIsLoading(false);
      }
    };

    renderDiagram();
  }, [chart, diagramId]);

  if (isLoading) {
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
      className={`mermaid-container overflow-x-auto rounded-lg border border-gray-200 p-2 sm:p-4 bg-white ${className}`}
      style={{
        // Ensure proper scrolling on mobile for wide diagrams
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'thin',
        msOverflowStyle: 'none',
      }}
    >
      <div 
        ref={elementRef} 
        className="mermaid-diagram min-w-0 flex justify-center"
        role="img"
        aria-label="Flowchart diagram"
      />
      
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