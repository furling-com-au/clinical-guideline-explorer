'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ChevronLeftIcon, 
  Bars3Icon, 
  XMarkIcon,
  ClockIcon,
  TagIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';
import { Guideline } from '@/lib/types';
import { cn } from '@/lib/utils';
import { TableOfContents } from './TableOfContents';

interface GuidelineLayoutProps {
  guideline: Guideline;
  children: React.ReactNode;
}

export function GuidelineLayout({ guideline, children }: GuidelineLayoutProps): JSX.Element {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                <ChevronLeftIcon className="w-4 h-4 mr-1" />
                Back to Guidelines
              </Link>
              
              <div className="hidden sm:block h-6 w-px bg-gray-300" />
              
              <h1 className="hidden sm:block text-lg font-semibold text-gray-900 truncate">
                {guideline.frontmatter.title}
              </h1>
            </div>

            {/* Right side - Mobile menu button */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors"
              aria-label="Toggle table of contents"
            >
              {sidebarOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Table of Contents */}
          <aside className={cn(
            'lg:w-80 lg:flex-shrink-0',
            'lg:block',
            sidebarOpen ? 'block' : 'hidden'
          )}>
            <div className="sticky top-24 space-y-6">
              {/* Guideline metadata */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-2">
                      {guideline.frontmatter.title}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {guideline.frontmatter.summary}
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-500">
                      <ClockIcon className="w-4 h-4 mr-2" />
                      Updated: {new Date(guideline.frontmatter.lastUpdated).toLocaleDateString()}
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <DocumentTextIcon className="w-4 h-4 mr-2" />
                      Version: {guideline.frontmatter.version}
                    </div>
                    
                    <div className="flex items-start text-sm text-gray-500">
                      <TagIcon className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                      <div className="flex flex-wrap gap-1">
                        {guideline.frontmatter.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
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
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <TableOfContents 
                  items={guideline.tableOfContents}
                  mobile={sidebarOpen}
                />
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Mobile guideline header */}
              <div className="lg:hidden px-6 py-4 border-b border-gray-200">
                <h1 className="text-xl font-semibold text-gray-900">
                  {guideline.frontmatter.title}
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  {guideline.frontmatter.summary}
                </p>
              </div>

              {/* Content */}
              <div className="px-6 py-8">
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