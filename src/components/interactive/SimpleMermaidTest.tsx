'use client';

import React, { useEffect } from 'react';

export function SimpleMermaidTest(): React.ReactElement {
  useEffect(() => {
    // Import mermaid on the client side
    import('mermaid').then((mermaid) => {
      try {
        mermaid.default.initialize({
          startOnLoad: true,
        });
        mermaid.default.contentLoaded();
      } catch (error) {
        console.error('Error initializing Mermaid:', error);
      }
    });
  }, []);

  return (
    <div className="p-4 border border-gray-200 rounded-lg bg-white">
      <h3 className="text-lg font-medium mb-4">Simple Mermaid Test</h3>
      <pre className="mermaid">
        {`graph TD
          A[Start] --> B{Is it working?}
          B -->|Yes| C[Great!]
          B -->|No| D[Debug]
          D --> A`}
      </pre>
    </div>
  );
}