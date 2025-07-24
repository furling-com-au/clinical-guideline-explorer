'use client';

import React, { useState, useEffect } from 'react';
import { TOCItem } from '@/lib/types';
import { cn } from '@/lib/utils';

interface TableOfContentsProps {
  items: TOCItem[];
  className?: string;
  mobile?: boolean;
}

export function TableOfContents({ items, className, mobile = false }: TableOfContentsProps): React.ReactElement {
  const [activeId, setActiveId] = useState<string>('');
  const [isVisible, setIsVisible] = useState(!mobile);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the first visible heading
        const visibleEntry = entries.find(entry => entry.isIntersecting);
        if (visibleEntry) {
          setActiveId(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-20% 0% -35% 0%',
        threshold: 0
      }
    );

    // Observe all headings
    const headingElements = items.flatMap(item => 
      getAllHeadingIds(item)
    ).map(id => document.getElementById(id)).filter(Boolean);

    headingElements.forEach(element => {
      if (element) observer.observe(element);
    });

    return () => {
      headingElements.forEach(element => {
        if (element) observer.unobserve(element);
      });
    };
  }, [items]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Add offset for fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update URL hash without triggering scroll
      window.history.replaceState(null, '', `#${id}`);
      
      // Close mobile TOC after selection
      if (mobile) {
        setIsVisible(false);
      }
    }
  };

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  if (!items.length) return <></>;  // Return empty fragment instead of null

  return (
    <nav className={cn('table-of-contents', className)}>
      {mobile && (
        <button
          onClick={toggleVisibility}
          className="flex items-center justify-between w-full min-h-touch p-4 text-left bg-gray-50 border border-gray-200 rounded-lg mb-2 hover:bg-gray-100 active:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
          aria-expanded={isVisible}
        >
          <span className="font-medium text-gray-900">Table of Contents</span>
          <svg
            className={cn(
              'w-5 h-5 text-gray-500 transition-transform',
              isVisible && 'rotate-180'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      )}
      
      <div className={cn(
        'toc-content',
        mobile && !isVisible && 'hidden',
        mobile && isVisible && 'bg-white border border-gray-200 rounded-lg p-4 shadow-sm'
      )}>
        {!mobile && (
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
            Contents
          </h3>
        )}
        
        <div className={cn(
          mobile && isVisible && 'max-h-[60vh] overflow-y-auto pr-2',
          'scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent'
        )}>
          <TOCList 
            items={items} 
            activeId={activeId} 
            onItemClick={handleClick}
            level={0}
          />
        </div>
        
        {mobile && isVisible && (
          <div className="mt-3 pt-3 border-t border-gray-200 text-center">
            <button
              onClick={toggleVisibility}
              className="text-sm text-blue-600 hover:text-blue-800 focus:outline-none focus:underline"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

interface TOCListProps {
  items: TOCItem[];
  activeId: string;
  onItemClick: (id: string) => void;
  level: number;
}

function TOCList({ items, activeId, onItemClick, level }: TOCListProps) {
  return (
    <ul className={cn(
      'space-y-1',
      level > 0 && 'ml-4 mt-1'
    )}>
      {items.map((item) => (
        <li key={item.id}>
          <button
            onClick={() => onItemClick(item.id)}
            className={cn(
              'block w-full text-left py-2 px-3 rounded text-sm transition-colors hover:bg-gray-100 active:bg-gray-200',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1',
              'min-h-[36px]', // Smaller than standard touch target but still accessible
              activeId === item.id 
                ? 'text-blue-600 bg-blue-50 font-medium border-l-2 border-blue-600 pl-3' 
                : 'text-gray-600 hover:text-gray-900',
              level === 0 && 'font-medium',
              level === 1 && 'text-xs',
              level >= 2 && 'text-xs text-gray-500'
            )}
          >
            {item.title}
          </button>
          
          {item.children && item.children.length > 0 && (
            <TOCList 
              items={item.children} 
              activeId={activeId} 
              onItemClick={onItemClick}
              level={level + 1}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

// Helper function to get all heading IDs from nested structure
function getAllHeadingIds(item: TOCItem): string[] {
  const ids = [item.id];
  if (item.children) {
    item.children.forEach(child => {
      ids.push(...getAllHeadingIds(child));
    });
  }
  return ids;
}

export default TableOfContents;