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

  // Simulate loading state for better UX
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
      
      // Call onUpdate callback if provided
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

  // Validate items to ensure they have required properties
  const validItems = items?.filter(item => item && typeof item.id === 'string' && typeof item.label === 'string') || [];
  
  const criticalItems = validItems.filter(item => item.critical);
  const checkedCriticalItems = criticalItems.filter(item => isItemChecked(item.id));
  const hasCriticalItems = criticalItems.length > 0;

  if (isLoading) {
    return <ChecklistSkeleton className={className} />;
  }

  // Graceful degradation if no items are provided
  if (!validItems.length) {
    return (
      <div className={`bg-white border border-gray-200 rounded-lg p-6 shadow-sm ${className}`}>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500">No checklist items available.</p>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-6 shadow-sm ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        
        {hasCriticalItems && (
          <div className="flex items-center space-x-2 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-gray-600">Critical items</span>
            </div>
            {checkedCriticalItems.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded px-2 py-1">
                <span className="text-red-700 font-medium">
                  {checkedCriticalItems.length} critical item{checkedCriticalItems.length !== 1 ? 's' : ''} checked
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="space-y-3">
        {validItems.map((item) => {
          const isChecked = isItemChecked(item.id);
          
          return (
            <div
              key={item.id}
              className={`border rounded-lg p-4 transition-colors ${
                isChecked
                  ? item.critical
                    ? 'bg-red-50 border-red-200'
                    : 'bg-blue-50 border-blue-200'
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <label className="flex items-start cursor-pointer min-h-touch py-1">
                <div className="flex items-center h-6 pt-0.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleItemToggle(item.id)}
                    className={`w-5 h-5 rounded border-gray-300 focus:ring-2 focus:ring-offset-2 ${
                      item.critical
                        ? 'text-red-600 focus:ring-red-500'
                        : 'text-blue-600 focus:ring-blue-500'
                    }`}
                  />
                </div>
                
                <div className="ml-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-sm font-medium ${
                        isChecked
                          ? item.critical
                            ? 'text-red-900'
                            : 'text-blue-900'
                          : 'text-gray-900'
                      }`}
                    >
                      {item.label}
                    </span>
                    
                    {item.critical && (
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-800">
                        Critical
                      </span>
                    )}
                  </div>
                  
                  {item.description && (
                    <p
                      className={`mt-1 text-sm ${
                        isChecked
                          ? item.critical
                            ? 'text-red-700'
                            : 'text-blue-700'
                          : 'text-gray-600'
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
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>
              {checkedItems.size} of {validItems.length} items checked
            </span>
            
            {hasCriticalItems && checkedCriticalItems.length > 0 && (
              <div className="text-red-600 font-medium">
                ⚠️ Critical items require attention
              </div>
            )}
          </div>
          
          {checkedItems.size === validItems.length && (
            <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-sm text-green-700">
              ✓ All items completed
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Export the component wrapped with error boundary
export const Checklist = withErrorBoundary(ChecklistComponent, {
  componentName: 'Checklist',
  fallback: (error, reset) => (
    <div className="bg-white border border-red-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <svg className="h-6 w-6 text-red-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-medium text-red-800">Checklist Error</h3>
          <p className="mt-2 text-sm text-red-700">
            {error.message || 'An error occurred while rendering the checklist.'}
          </p>
          <button
            onClick={reset}
            className="mt-3 px-4 py-2 bg-red-100 text-red-700 text-sm font-medium rounded-md hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  ),
});

