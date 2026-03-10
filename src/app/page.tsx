import { Suspense } from 'react';
import {
  getAllGuidelines,
  getGuidelineTags,
} from '@/lib/guidelines';
import { ClientSideSearch } from '@/components/ui/ClientSideSearch';
import { GuidelineCardSkeleton, Skeleton } from '@/components/ui/Skeleton';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

function SearchSectionLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-12 w-full rounded-xl" />
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-8 w-20 rounded-full" />
        <Skeleton className="h-8 w-24 rounded-full" />
        <Skeleton className="h-8 w-16 rounded-full" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        <GuidelineCardSkeleton />
        <GuidelineCardSkeleton />
        <GuidelineCardSkeleton />
      </div>
    </div>
  );
}

async function SearchSection() {
  try {
    const allGuidelines = await getAllGuidelines();
    const allTags = await getGuidelineTags();

    return (
      <ErrorBoundary
        fallback={
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="text-lg font-medium text-red-800 mb-2">Search Error</h3>
            <p className="text-red-700">
              There was an error loading the search functionality. Please try refreshing the page.
            </p>
          </div>
        }
      >
        <ClientSideSearch initialGuidelines={allGuidelines} allTags={allTags} />
      </ErrorBoundary>
    );
  } catch (error) {
    console.error('Error loading search section:', error);
    throw error;
  }
}

export default function Home() {
  return (
    <div className="space-y-10">
      {/* Development banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-center">
        <p className="text-sm font-medium text-amber-800">
          In development — not for clinical decision making
        </p>
      </div>

      {/* Hero Section */}
      <div className="relative">
        {/* Decorative background element */}
        <div className="absolute -top-8 -right-8 w-64 h-64 bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-4 -left-12 w-48 h-48 bg-primary-200/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-display text-surface-900 mb-4">
            Learn Clinical Guidelines,{' '}
            <span className="text-primary-600">Interactively</span>
          </h1>
          <p className="text-lg text-surface-500 leading-relaxed">
            Practice-ready guidelines with built-in calculators, decision trees,
            and checklists designed for medical students.
          </p>
        </div>
      </div>

      {/* Feature highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-surface-200 shadow-card">
          <div className="flex-shrink-0 w-9 h-9 rounded-md bg-primary-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007v-.008zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-surface-900">Risk Calculators</h3>
            <p className="text-sm text-surface-500 mt-0.5">Score-based clinical risk assessment tools</p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-surface-200 shadow-card">
          <div className="flex-shrink-0 w-9 h-9 rounded-md bg-violet-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-surface-900">Decision Trees</h3>
            <p className="text-sm text-surface-500 mt-0.5">Step-by-step clinical decision pathways</p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-lg bg-white border border-surface-200 shadow-card">
          <div className="flex-shrink-0 w-9 h-9 rounded-md bg-amber-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-surface-900">Checklists</h3>
            <p className="text-sm text-surface-500 mt-0.5">Track critical steps and red flags</p>
          </div>
        </div>
      </div>

      {/* Search and Guidelines */}
      <Suspense fallback={<SearchSectionLoading />}>
        <SearchSection />
      </Suspense>
    </div>
  );
}
