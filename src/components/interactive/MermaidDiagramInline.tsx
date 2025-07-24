'use client';

import React, { useEffect, useRef } from 'react';

interface MermaidDiagramInlineProps {
  code: string;
  className?: string;
}

export function MermaidDiagramInline({ code, className = '' }: MermaidDiagramInlineProps): React.ReactElement {
  const mermaidRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    // Simple approach: import mermaid and initialize it
    import('mermaid').then((mermaid) => {
      mermaid.default.initialize({
        startOnLoad: true,
        theme: 'default',
        securityLevel: 'loose',
        fontFamily: 'ui-sans-serif, system-ui',
      });
      
      // Force mermaid to process the diagram
      try {
        mermaid.default.contentLoaded();
      } catch (error) {
        console.error('Error processing Mermaid diagrams:', error);
      }
    });
  }, []);

  return (
    <div className={`overflow-x-auto rounded-lg border border-gray-200 p-2 sm:p-4 bg-white ${className}`}>
      <pre 
        ref={mermaidRef}
        className="mermaid"
        suppressHydrationWarning
      >
        {code}
      </pre>
      <div className="mt-2 text-center text-xs text-gray-500 sm:hidden">
        Swipe horizontally to view full diagram
      </div>
    </div>
  );
}