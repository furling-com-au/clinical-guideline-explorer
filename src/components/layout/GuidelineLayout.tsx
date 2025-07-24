'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronLeftIcon, 
  Bars3Icon, 
  XMarkIcon,
  ClockIcon,
  TagIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';
import { TableOfContents } from './TableOfContents';
import { Guideline } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { TableOfContentsSkeleton } from '@/components/ui/Skeleton';

interface GuidelineLayoutProps {
  guideline: Guideline;
  children: React.ReactNode;
}

export function GuidelineLayout({ guideline, children }: GuidelineLayoutProps): React.ReactElement {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state for better UX
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);

  const toggleSidebar = (): void => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = (): void => {
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left side - Back button and title */}
            <div className="flex items-center space-x-4 overflow-hidden">
              <Link
                href="/"
                className="inline-flex items-center min-h-touch px-2 py-1 rounded-md text-sm font-[500] text-gray-500 hover:text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-1 flex-shrink-0" />
                <span className="hidden xs:inline">Back to Guidelines</span>
                <span className="xs:hidden">Back</span>
              </Link>
              
              <div className="hidden sm:block h-6 w-px bg-gray-300" />
              
              <h1 className="hidden sm:block text-[1.125rem] font-[600] text-gray-900 truncate">
                {guideline.frontmatter.title}
              </h1>
            </div>

            {/* Right side - Mobile menu button */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden inline-flex items-center justify-center min-h-touch min-w-touch p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
              aria-label="Toggle table of contents"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? (
                <XMarkIcon className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Sidebar - Table of Contents */}
          <aside className={cn(
            'lg:w-80 lg:flex-shrink-0',
            'lg:block',
            sidebarOpen ? 'fixed inset-0 z-40 pt-16 px-4 pb-4 overflow-y-auto bg-gray-50 lg:static lg:inset-auto lg:p-0 lg:overflow-y-visible' : 'hidden'
          )}>
            <div className="sticky top-24 space-y-6">
              {/* Guideline metadata */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-[1.125rem] font-[600] text-gray-900 mb-2">
                      {guideline.frontmatter.title}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {guideline.frontmatter.summary}
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-500">
                      <ClockIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                      <span>Updated: {new Date(guideline.frontmatter.lastUpdated).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <DocumentTextIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                      <span>Version: {guideline.frontmatter.version}</span>
                    </div>
                    
                    <div className="flex items-start text-sm text-gray-500">
                      <TagIcon className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                      <div className="flex flex-wrap gap-1">
                        {guideline.frontmatter.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-[500] bg-blue-100 text-blue-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Table of Contents */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
                <ErrorBoundary
                  componentName="TableOfContents"
                  fallback={
                    <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                      <p className="text-sm text-red-700">
                        Error loading table of contents.
                      </p>
                    </div>
                  }
                >
                  {isLoading ? (
                    <TableOfContentsSkeleton />
                  ) : (
                    <TableOfContents 
                      items={guideline.tableOfContents}
                      mobile={sidebarOpen && window.innerWidth < 1024}
                    />
                  )}
                </ErrorBoundary>
              </div>
              
              {/* Mobile close button */}
              <div className="lg:hidden pt-2 pb-6 text-center">
                <button
                  onClick={closeSidebar}
                  className="inline-flex items-center justify-center min-h-touch px-4 py-2 rounded-md text-sm font-[500] text-gray-600 bg-white border border-gray-300 hover:bg-gray-50 active:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                >
                  Close Menu
                </button>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Mobile guideline header */}
              <div className="lg:hidden px-4 sm:px-6 py-4 border-b border-gray-200">
                <h1 className="text-[1.25rem] font-[600] text-gray-900">
                  {guideline.frontmatter.title}
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  {guideline.frontmatter.summary}
                </p>
              </div>

              {/* Content */}
              <div className="px-4 sm:px-6 py-6 sm:py-8">
                {children}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-30 bg-black bg-opacity-50"
          onClick={closeSidebar}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              closeSidebar();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
        />
      )}
    </div>
  );
}