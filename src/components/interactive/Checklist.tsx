'use client';

import React, { useState, useCallback } from 'react';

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

export const Checklist: React.FC<ChecklistProps> = ({
  title,
  items,
  onUpdate,
  className = ''
}) => {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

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
        onUpdate(Array.from(newCheckedItems));
      }
      
      return newCheckedItems;
    });
  }, [onUpdate]);

  const isItemChecked = useCallback((itemId: string) => {
    return checkedItems.has(itemId);
  }, [checkedItems]);

  const criticalItems = items.filter(item => item.critical);
  const checkedCriticalItems = criticalItems.filter(item => isItemChecked(item.id));
  const hasCriticalItems = criticalItems.length > 0;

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
        {items.map((item) => {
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
              <label className="flex items-start cursor-pointer">
                <div className="flex items-center h-5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleItemToggle(item.id)}
                    className={`w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-offset-2 ${
                      item.critical
                        ? 'text-red-600 focus:ring-red-500'
                        : 'text-blue-600 focus:ring-blue-500'
                    }`}
                  />
                </div>
                
                <div className="ml-3 flex-1">
                  <div className="flex items-center">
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
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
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

      {items.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>
              {checkedItems.size} of {items.length} items checked
            </span>
            
            {hasCriticalItems && checkedCriticalItems.length > 0 && (
              <div className="text-red-600 font-medium">
                ⚠️ Critical items require attention
              </div>
            )}
          </div>
          
          {checkedItems.size === items.length && (
            <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-sm text-green-700">
              ✓ All items completed
            </div>
          )}
        </div>
      )}
    </div>
  );
};

