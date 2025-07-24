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

  // Handle tag selection
  const handleTagSelect = (tag: string) => {
    const newSelectedTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];
    
    setSelectedTags(newSelectedTags);
    filterGuidelines(searchQuery, newSelectedTags);
  };

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    filterGuidelines(query, selectedTags);
  };

  // Filter guidelines based on search query and selected tags
  const filterGuidelines = (query: string, tags: string[]) => {
    if (!query && tags.length === 0) {
      // If no query and no tags, show all guidelines
      setGuidelines(initialGuidelines);
      return;
    }
    
    // Filter by search query and selected tags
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

  // Clear all filters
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
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Available Guidelines
          {selectedTags.length > 0 && (
            <span className="ml-2 text-sm font-normal text-gray-500">
              (Filtered by: {selectedTags.join(', ')})
            </span>
          )}
        </h2>
        
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {guidelines.length > 0 ? (
            guidelines.map((guideline) => (
              <GuidelineCard
                key={guideline.slug}
                slug={guideline.slug}
                title={guideline.title}
                summary={guideline.summary}
                tags={guideline.tags}
                category={guideline.category}
                lastUpdated={guideline.lastUpdated}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500">No guidelines found matching your criteria.</p>
              <button 
                onClick={clearFilters}
                className="mt-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800"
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