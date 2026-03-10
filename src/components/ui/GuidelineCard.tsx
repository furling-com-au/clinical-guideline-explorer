import React from 'react';
import Link from 'next/link';
import { getCategoryColor } from '@/lib/utils';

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
  const catColors = getCategoryColor(category || 'general');

  return (
    <Link href={`/guidelines/${slug}`} className="block group">
      <div
        className={`bg-white rounded-lg border border-surface-200 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 p-5 h-full border-l-4 ${catColors.border} ${className}`}
      >
        <div className="flex flex-col h-full">
          {/* Header with category dot */}
          <div className="flex items-start gap-2 mb-2.5">
            {category && (
              <span className={`mt-1.5 flex-shrink-0 w-2.5 h-2.5 rounded-full ${catColors.dot}`} />
            )}
            <h3 className="text-base font-semibold text-surface-900 group-hover:text-primary-700 transition-colors duration-200 line-clamp-2 tracking-heading">
              {title}
            </h3>
          </div>

          {/* Summary */}
          <p className="text-surface-500 text-sm mb-4 flex-grow line-clamp-3 leading-relaxed">
            {summary}
          </p>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs bg-surface-100 text-surface-600 rounded-md"
                >
                  {tag}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="px-2 py-0.5 text-xs bg-surface-100 text-surface-400 rounded-md">
                  +{tags.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Footer */}
          {lastUpdated && (
            <div className="text-xs text-surface-400 mt-auto pt-2 border-t border-surface-100">
              Updated {new Date(lastUpdated).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
