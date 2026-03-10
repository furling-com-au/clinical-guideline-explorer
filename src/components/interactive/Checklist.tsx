'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { withErrorBoundary } from '@/components/ui/ErrorBoundary';
import { ChecklistSkeleton } from '@/components/ui/Skeleton';

export interface ChecklistItem {
  id: string;
  label: string;
  description?: string;
  critical?: boolean;
}

export interface ChecklistProps {
  title: string;
  items: ChecklistItem[];
  onUpdate?: (checkedItems: string[]) => void;
  className?: string;
}

function ChecklistComponent({
  title,
  items,
  onUpdate,
  className = ''
}: ChecklistProps): React.ReactElement {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const handleItemToggle = useCallback((itemId: string) => {
    setCheckedItems(prev => {
      const newCheckedItems = new Set(prev);
      if (newCheckedItems.has(itemId)) {
        newCheckedItems.delete(itemId);
      } else {
        newCheckedItems.add(itemId);
      }

      if (onUpdate) {
        try {
          onUpdate(Array.from(newCheckedItems));
        } catch (error) {
          console.error('Error in checklist onUpdate callback:', error);
        }
      }

      return newCheckedItems;
    });
  }, [onUpdate]);

  const isItemChecked = useCallback((itemId: string) => {
    return checkedItems.has(itemId);
  }, [checkedItems]);

  const validItems = items?.filter(item => item && typeof item.id === 'string' && typeof item.label === 'string') || [];

  const criticalItems = validItems.filter(item => item.critical);
  const checkedCriticalItems = criticalItems.filter(item => isItemChecked(item.id));
  const hasCriticalItems = criticalItems.length > 0;
  const progressPercent = validItems.length > 0 ? (checkedItems.size / validItems.length) * 100 : 0;

  if (isLoading) {
    return <ChecklistSkeleton className={className} />;
  }

  if (!validItems.length) {
    return (
      <div className={`bg-white border border-surface-200 rounded-lg p-6 shadow-card ${className}`}>
        <h3 className="text-lg font-semibold text-surface-900 mb-2">{title}</h3>
        <p className="text-surface-500">No checklist items available.</p>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-surface-200 rounded-lg shadow-card overflow-hidden ${className}`}>
      {/* Progress bar */}
      <div className="h-1.5 bg-surface-100">
        <div
          className="h-full bg-primary-500 transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-surface-900 mb-2">{title}</h3>

          {hasCriticalItems && (
            <div className="flex items-center space-x-2 text-sm">
              <div className="flex items-center">
                <div className="w-2.5 h-2.5 bg-rose-500 rounded-full mr-2"></div>
                <span className="text-surface-500">Critical items</span>
              </div>
              {checkedCriticalItems.length > 0 && (
                <div className="bg-rose-50 border border-rose-200 rounded px-2 py-0.5">
                  <span className="text-rose-700 text-xs font-medium">
                    {checkedCriticalItems.length} critical item{checkedCriticalItems.length !== 1 ? 's' : ''} checked
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2.5">
          {validItems.map((item) => {
            const isChecked = isItemChecked(item.id);

            return (
              <div
                key={item.id}
                className={`border rounded-lg p-4 transition-all ${
                  item.critical ? 'border-l-4' : ''
                } ${
                  isChecked
                    ? item.critical
                      ? 'bg-rose-50/50 border-rose-200 border-l-rose-500'
                      : 'bg-primary-50/50 border-primary-200'
                    : item.critical
                      ? 'bg-white border-surface-200 border-l-rose-300 hover:bg-rose-50/30'
                      : 'bg-white border-surface-200 hover:bg-surface-50'
                }`}
              >
                <label className="flex items-start cursor-pointer min-h-touch py-1">
                  <div className="flex items-center h-6 pt-0.5">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleItemToggle(item.id)}
                      className={`w-5 h-5 rounded border-surface-300 focus:ring-2 focus:ring-offset-2 ${
                        item.critical
                          ? 'text-rose-600 focus:ring-rose-500'
                          : 'text-primary-600 focus:ring-primary-500'
                      }`}
                    />
                  </div>

                  <div className="ml-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm font-medium ${
                          isChecked
                            ? item.critical
                              ? 'text-rose-900'
                              : 'text-primary-900'
                            : 'text-surface-900'
                        }`}
                      >
                        {item.label}
                      </span>

                      {item.critical && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-rose-100 text-rose-800">
                          Critical
                        </span>
                      )}
                    </div>

                    {item.description && (
                      <p
                        className={`mt-1 text-sm ${
                          isChecked
                            ? item.critical
                              ? 'text-rose-700'
                              : 'text-primary-700'
                            : 'text-surface-500'
                        }`}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                </label>
              </div>
            );
          })}
        </div>

        {validItems.length > 0 && (
          <div className="mt-4 pt-4 border-t border-surface-200">
            <div className="flex justify-between items-center text-sm text-surface-500">
              <span>
                {checkedItems.size} of {validItems.length} items checked
              </span>

              {hasCriticalItems && checkedCriticalItems.length > 0 && (
                <div className="text-rose-600 font-medium text-xs">
                  Critical items require attention
                </div>
              )}
            </div>

            {checkedItems.size === validItems.length && (
              <div className="mt-2 p-2 bg-emerald-50 border border-emerald-200 rounded text-sm text-emerald-700 animate-scale-in">
                All items completed
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export const Checklist = withErrorBoundary(ChecklistComponent, {
  componentName: 'Checklist',
  fallback: (error, reset) => (
    <div className="bg-white border border-rose-200 rounded-lg p-6 shadow-card">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 w-9 h-9 rounded-md bg-rose-100 flex items-center justify-center">
          <svg className="h-5 w-5 text-rose-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-medium text-rose-800">Checklist Error</h3>
          <p className="mt-2 text-sm text-rose-700">
            {error.message || 'An error occurred while rendering the checklist.'}
          </p>
          <button
            onClick={reset}
            className="mt-3 px-4 py-2 bg-rose-100 text-rose-700 text-sm font-medium rounded-md hover:bg-rose-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  ),
});
