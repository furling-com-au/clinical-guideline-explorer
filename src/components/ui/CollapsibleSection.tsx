'use client';

import React, { useState } from 'react';
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}

export function CollapsibleSection({
  title,
  children,
  defaultExpanded = false,
  className = ''
}: CollapsibleSectionProps): React.ReactElement {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const toggleExpanded = (): void => {
    setIsExpanded(!isExpanded);
  };

  const contentId = `collapsible-content-${title.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className={cn(
      'border border-gray-200 rounded-lg overflow-hidden shadow-sm',
      className
    )}>
      <button
        onClick={toggleExpanded}
        className={cn(
          "w-full px-4 py-4 min-h-touch",
          "bg-gray-50 hover:bg-gray-100 active:bg-gray-200",
          "transition-colors duration-200",
          "flex items-center justify-between text-left",
          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        )}
        aria-expanded={isExpanded}
        aria-controls={contentId}
      >
        <span className="font-[500] text-gray-900 text-sm sm:text-base">{title}</span>
        <div className="ml-2 flex-shrink-0">
          {isExpanded ? (
            <ChevronDownIcon className="h-5 w-5 text-gray-500" aria-hidden="true" />
          ) : (
            <ChevronRightIcon className="h-5 w-5 text-gray-500" aria-hidden="true" />
          )}
        </div>
      </button>
      
      <div
        id={contentId}
        className={cn(
          "transition-all duration-300 ease-in-out overflow-hidden",
          isExpanded ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="p-4 sm:p-5 bg-white">
          {children}
        </div>
      </div>
    </div>
  );
}