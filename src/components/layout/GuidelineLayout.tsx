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
import { cn, getCategoryColor } from '@/lib/utils';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { TableOfContentsSkeleton } from '@/components/ui/Skeleton';

interface GuidelineLayoutProps {
  guideline: Guideline;
  children: React.ReactNode;
}

export function GuidelineLayout({ guideline, children }: GuidelineLayoutProps): React.ReactElement {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const catColors = getCategoryColor(guideline.frontmatter.category || 'general');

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
    <div className="min-h-screen bg-surface-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-card border-b border-surface-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4 overflow-hidden">
              <Link
                href="/"
                className="inline-flex items-center min-h-touch px-2 py-1 rounded-md text-sm font-medium text-surface-500 hover:text-primary-700 hover:bg-surface-50 active:bg-surface-100 transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-1 flex-shrink-0" />
                <span className="hidden xs:inline">Back to Guidelines</span>
                <span className="xs:hidden">Back</span>
              </Link>

              <div className="hidden sm:block h-6 w-px bg-surface-200" />

              <h1 className="hidden sm:block text-[1.125rem] font-semibold text-surface-900 truncate">
                {guideline.frontmatter.title}
              </h1>
            </div>

            <button
              onClick={toggleSidebar}
              className="lg:hidden inline-flex items-center justify-center min-h-touch min-w-touch p-2 rounded-md text-surface-500 hover:text-primary-600 hover:bg-surface-100 active:bg-surface-200 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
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
          {/* Sidebar */}
          <aside className={cn(
            'lg:w-80 lg:flex-shrink-0',
            'lg:block',
            sidebarOpen ? 'fixed inset-0 z-40 pt-16 px-4 pb-4 overflow-y-auto bg-surface-50 lg:static lg:inset-auto lg:p-0 lg:overflow-y-visible' : 'hidden'
          )}>
            <div className="sticky top-24 space-y-5">
              {/* Guideline metadata */}
              <div className={`bg-white rounded-lg shadow-card border border-surface-200 overflow-hidden`}>
                {/* Category color accent bar */}
                <div className={`h-1.5 ${catColors.dot}`} />
                <div className="p-4 sm:p-5">
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-[1.125rem] font-semibold text-surface-900 mb-2">
                        {guideline.frontmatter.title}
                      </h2>
                      <p className="text-sm text-surface-500 leading-relaxed">
                        {guideline.frontmatter.summary}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center text-sm text-surface-500">
                        <ClockIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>Updated {new Date(guideline.frontmatter.lastUpdated).toLocaleDateString()}</span>
                      </div>

                      <div className="flex items-center text-sm text-surface-500">
                        <DocumentTextIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>Version {guideline.frontmatter.version}</span>
                      </div>

                      <div className="flex items-start text-sm text-surface-500">
                        <TagIcon className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                        <div className="flex flex-wrap gap-1">
                          {guideline.frontmatter.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${catColors.badge}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Table of Contents */}
              <div className="bg-white rounded-lg shadow-card border border-surface-200 p-4 sm:p-5">
                <ErrorBoundary
                  componentName="TableOfContents"
                  fallback={
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-md">
                      <p className="text-sm text-rose-700">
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
                  className="inline-flex items-center justify-center min-h-touch px-4 py-2 rounded-md text-sm font-medium text-surface-600 bg-white border border-surface-200 hover:bg-surface-50 active:bg-surface-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
                >
                  Close Menu
                </button>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            <div className="bg-white rounded-lg shadow-card border border-surface-200">
              {/* Mobile guideline header */}
              <div className="lg:hidden px-4 sm:px-6 py-4 border-b border-surface-200">
                <h1 className="text-[1.25rem] font-semibold text-surface-900">
                  {guideline.frontmatter.title}
                </h1>
                <p className="text-sm text-surface-500 mt-1">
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
          className="lg:hidden fixed inset-0 z-30 bg-black/20 backdrop-blur-sm"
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
