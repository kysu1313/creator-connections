import { useState, useEffect, useCallback } from 'react';
import { Button, Input } from '../components/common';
import { UserCard } from '../components/features/UserCard';
import { useSearch } from '../hooks/useFirestore';
import { SearchFilters, UserRole } from '../types';

export function Discover() {
  const { results, loading, hasMore, search, loadMore, resetSearch } = useSearch();

  const [filters, setFilters] = useState<SearchFilters>({
    role: 'all',
    query: '',
  });
  const [searchQuery, setSearchQuery] = useState('');

  const performSearch = useCallback(
    (newFilters: SearchFilters) => {
      resetSearch();
      search(newFilters, true);
    },
    [search, resetSearch]
  );

  useEffect(() => {
    performSearch(filters);
  }, []);

  const handleRoleChange = (role: UserRole | 'all') => {
    const newFilters = { ...filters, role };
    setFilters(newFilters);
    performSearch(newFilters);
  };

  const handleSearch = () => {
    const newFilters = { ...filters, query: searchQuery };
    setFilters(newFilters);
    performSearch(newFilters);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleLoadMore = () => {
    loadMore(filters);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Discover Creators & Investors
        </h1>
        <p className="text-gray-600">
          Find the perfect match for your next collaboration
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by name or bio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <Button onClick={handleSearch}>Search</Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-sm text-gray-500 mr-2 self-center">
            Filter by role:
          </span>
          <button
            onClick={() => handleRoleChange('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.role === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => handleRoleChange('creator')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.role === 'creator'
                ? 'bg-purple-600 text-white'
                : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
            }`}
          >
            Creators
          </button>
          <button
            onClick={() => handleRoleChange('investor')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.role === 'investor'
                ? 'bg-green-600 text-white'
                : 'bg-green-50 text-green-700 hover:bg-green-100'
            }`}
          >
            Investors
          </button>
        </div>
      </div>

      {loading && results.length === 0 ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 text-gray-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No profiles found
          </h3>
          <p className="text-gray-500">
            Try adjusting your search filters or check back later
          </p>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((user) => (
              <UserCard key={user.uid} user={user} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 text-center">
              <Button
                variant="secondary"
                onClick={handleLoadMore}
                isLoading={loading}
              >
                Load More
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
