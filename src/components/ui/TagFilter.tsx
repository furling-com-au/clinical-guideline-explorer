'use client';

import React, { useState } from 'react';

interface TagFilterProps {
  tags: string[];
  selectedTags: string[];
  onTagSelect: (tag: string) => void;
  className?: string;
}

export default function TagFilter({
  tags,
  selectedTags,
  onTagSelect,
  className = ''
}: TagFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const displayTags = isExpanded ? tags : tags.slice(0, 5);
  const hasMoreTags = tags.length > 5;

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-surface-600">Filter by tag</h3>
        {hasMoreTags && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-primary-600 hover:text-primary-700 font-medium"
          >
            {isExpanded ? 'Show less' : 'Show all'}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {displayTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onTagSelect(tag)}
            className={`px-3 py-1 text-sm rounded-full transition-all active:scale-95 ${
              selectedTags.includes(tag)
                ? 'bg-primary-100 text-primary-800 border border-primary-300 shadow-sm'
                : 'bg-white text-surface-600 border border-surface-200 hover:border-primary-300 hover:text-primary-700'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
