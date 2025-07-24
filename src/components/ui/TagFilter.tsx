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
  
  // Show all tags if expanded, otherwise show first 5
  const displayTags = isExpanded ? tags : tags.slice(0, 5);
  const hasMoreTags = tags.length > 5;

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-700">Filter by Tag</h3>
        {hasMoreTags && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-blue-600 hover:text-blue-800"
          >
            {isExpanded ? 'Show Less' : 'Show All'}
          </button>
        )}
      </div>
      
      <div className="flex flex-wrap gap-2">
        {displayTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onTagSelect(tag)}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${
              selectedTags.includes(tag)
                ? 'bg-blue-100 text-blue-800 border border-blue-300'
                : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}