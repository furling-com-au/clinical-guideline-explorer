import { Suspense } from 'react';
import {
  getAllGuidelines,
  getGuidelineTags,
  getGuidelineStats
} from '@/lib/guidelines';
import { ClientSideSearch } from '@/components/ui/ClientSideSearch';
import { GuidelineCardSkeleton, Skeleton } from '@/components/ui/Skeleton';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

// Loading component for the search section
function SearchSectionLoading() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="space-y-4">
        <Skeleton className="h-10 w-full rounded-md" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-16 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          <GuidelineCardSkeleton />
          <GuidelineCardSkeleton />
          <GuidelineCardSkeleton />
        </div>
      </div>
    </div>
  );
}

// Stats section with loading state
async function StatsSection() {
  try {
    const stats = await getGuidelineStats();
    const allGuidelines = await getAllGuidelines();

    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-sm text-gray-500">Total Guidelines</p>
          <p className="text-2xl font-bold text-blue-600">{stats.totalGuidelines}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-sm text-gray-500">Categories</p>
          <p className="text-2xl font-bold text-blue-600">{stats.categoriesCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-sm text-gray-500">Tags</p>
          <p className="text-2xl font-bold text-blue-600">{stats.tagsCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-sm text-gray-500">Last Updated</p>
          <p className="text-2xl font-bold text-blue-600">
            {allGuidelines.length > 0
              ? new Date(allGuidelines[0].lastUpdated).toLocaleDateString()
              : 'N/A'}
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error loading stats:', error);
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700 text-sm">
          Error loading statistics. Please try refreshing the page.
        </p>
      </div>
    );
  }
}

// Loading state for stats section
function StatsLoading() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
          <Skeleton className="h-4 w-20 mx-auto mb-2" />
          <Skeleton className="h-8 w-12 mx-auto" />
        </div>
      ))}
    </div>
  );
}

// Search section with error boundary
async function SearchSection() {
  try {
    const allGuidelines = await getAllGuidelines();
    const allTags = await getGuidelineTags();

    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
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
      </div>
    );
  } catch (error) {
    console.error('Error loading search section:', error);
    throw error; // Let the error boundary handle it
  }
}

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header Section */}
      <div className="text-center">
        <h1 className="text-[1.875rem] sm:text-[2.25rem] font-bold text-gray-900 mb-4">
          Proof of Concept - Clinical Guidelines Explorer
          
        </h1>
        <h2 className="text-[1.25rem] sm:text-[1.5rem] font-bold text-gray-900 mb-4">
          DO NOT USE THIS FOR CLINICAL DECISION MAKING - STILL IN DEVELOPMENT
        </h2>
        
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          

          Interactive clinical guidelines for healthcare professionals.
          Access PPGs with calculators, decision trees, and mobile-optimized interfaces.
        </p>
      </div>

      {/* Search and Filter Section with Suspense */}
      <Suspense fallback={<SearchSectionLoading />}>
        <SearchSection />
      </Suspense>

      {/* Stats Section with Suspense */}
      <Suspense fallback={<StatsLoading />}>
        <div aria-label="stats grid">
          <StatsSection />
        </div>
      </Suspense>

      {/* Info Section */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          About This Application
        </h3>
        <p className="text-blue-800 text-sm">
          This application transforms static clinical guidelines into interactive,
          mobile-friendly experiences. Features include risk calculators, decision trees,
          and collapsible content sections designed for healthcare professionals.
        </p>
      </div>
    </div>
  );
}
