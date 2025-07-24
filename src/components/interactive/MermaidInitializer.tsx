'use client';

import { useEffect } from 'react';

export function MermaidInitializer(): null {
  useEffect(() => {
    // Only run on client side
    if (typeof window !== 'undefined') {
      // Dynamic import to ensure mermaid only loads on client
      import('mermaid').then((mermaid) => {
        try {
          // Initialize mermaid with configuration
          mermaid.default.initialize({
            startOnLoad: true,
            theme: 'default',
            securityLevel: 'loose',
          });
        } catch (error) {
          console.error('Error initializing Mermaid:', error);
        }
      });
    }
  }, []);

  return null;
}