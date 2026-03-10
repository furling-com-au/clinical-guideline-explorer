'use client';

import { useState } from 'react';
import { GuidelineMetadata } from '@/lib/types';
import SearchBar from '@/components/ui/SearchBar';
import TagFilter from '@/components/ui/TagFilter';
import GuidelineCard from '@/components/ui/GuidelineCard';

interface ClientSideSearchProps {
  initialGuidelines: GuidelineMetadata[];
  allTags: string[];
}

export function ClientSideSearch({
  initialGuidelines,
  allTags
}: ClientSideSearchProps) {
  const [guidelines, setGuidelines] = useState<GuidelineMetadata[]>(initialGuidelines);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleTagSelect = (tag: string) => {
    const newSelectedTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];

    setSelectedTags(newSelectedTags);
    filterGuidelines(searchQuery, newSelectedTags);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    filterGuidelines(query, selectedTags);
  };

  const filterGuidelines = (query: string, tags: string[]) => {
    if (!query && tags.length === 0) {
      setGuidelines(initialGuidelines);
      return;
    }

    const filtered = initialGuidelines.filter(guideline => {
      const matchesSearch = !query ||
        guideline.title.toLowerCase().includes(query.toLowerCase()) ||
        guideline.summary.toLowerCase().includes(query.toLowerCase());

      const matchesTags = tags.length === 0 ||
        tags.some(tag => guideline.tags.includes(tag));

      return matchesSearch && matchesTags;
    });

    setGuidelines(filtered);
  };

  const clearFilters = () => {
    setSelectedTags([]);
    setSearchQuery('');
    setGuidelines(initialGuidelines);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search guidelines by title or content..."
        />

        <TagFilter
          tags={allTags}
          selectedTags={selectedTags}
          onTagSelect={handleTagSelect}
        />
      </div>

      {/* Guidelines Grid */}
      <div className="mt-6">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-lg font-semibold text-surface-800">
            Guidelines
          </h2>
          {selectedTags.length > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {guidelines.length > 0 ? (
            guidelines.map((guideline, index) => (
              <div
                key={guideline.slug}
                className={`animate-slide-up stagger-${Math.min(index + 1, 6)}`}
              >
                <GuidelineCard
                  slug={guideline.slug}
                  title={guideline.title}
                  summary={guideline.summary}
                  tags={guideline.tags}
                  category={guideline.category}
                  lastUpdated={guideline.lastUpdated}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 bg-surface-100 rounded-lg">
              <p className="text-surface-500">No guidelines found matching your criteria.</p>
              <button
                onClick={clearFilters}
                className="mt-2 px-4 py-2 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
