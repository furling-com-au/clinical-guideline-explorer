import React from 'react';
import Link from 'next/link';

interface GuidelineCardProps {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  lastUpdated?: string;
  category?: string;
  className?: string;
}

export default function GuidelineCard({
  slug,
  title,
  summary,
  tags,
  lastUpdated,
  category,
  className = ''
}: GuidelineCardProps) {
  return (
    <Link href={`/guidelines/${slug}`} className="block group">
      <div className={`bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 p-6 h-full ${className}`}>
        <div className="flex flex-col h-full">
          {/* Header with category badge */}
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
              {title}
            </h3>
            {category && (
              <span className="ml-2 px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full whitespace-nowrap">
                {category}
              </span>
            )}
          </div>

          {/* Summary */}
          <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">
            {summary}
          </p>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
                >
                  {tag}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="px-2 py-1 text-xs bg-gray-100 text-gray-500 rounded-md">
                  +{tags.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Footer with last updated */}
          {lastUpdated && (
            <div className="text-xs text-gray-500 mt-auto">
              Updated: {new Date(lastUpdated).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}