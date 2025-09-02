import React, { useState, useMemo } from 'react';
import { useAppStore } from '../store';
import { CheckCircle, Clock, TrendingUp, Filter, Search, Flag, RefreshCw } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { apiService } from '../services/api';

const TrendsPage: React.FC = () => {
  const { trends, markTrendComplete, filterOptions, setFilterOptions, setTrends, setLoading, isLoading } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isSearching, setIsSearching] = useState(false);

  const filteredTrends = useMemo(() => {
    return trends.filter(trend => {
      const matchesSearch = trend.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           trend.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           trend.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || 
                           (statusFilter === 'active' && !trend.isCompleted) ||
                           (statusFilter === 'completed' && trend.isCompleted);
      
      const matchesCountry = countryFilter === 'all' || trend.country === countryFilter;
      const matchesCategory = categoryFilter === 'all' || trend.category === categoryFilter;
      
      return matchesSearch && matchesStatus && matchesCountry && matchesCategory;
    });
  }, [trends, searchTerm, statusFilter, countryFilter, categoryFilter]);

  const activeTrends = trends.filter(t => !t.isCompleted);
  const completedTrends = trends.filter(t => t.isCompleted);

  const getCountryFlag = (country: string) => {
    const flags: Record<string, string> = {
      'USA': '🇺🇸',
      'Australia': '🇦🇺',
      'Mexico': '🇲🇽',
      'Canada': '🇨🇦'
    };
    return flags[country] || '🌍';
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'technology': 'bg-blue-100 text-blue-800',
      'culture': 'bg-purple-100 text-purple-800',
      'entertainment': 'bg-pink-100 text-pink-800',
      'social': 'bg-green-100 text-green-800',
      'news': 'bg-red-100 text-red-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const handleMarkComplete = (trendId: string) => {
    if (window.confirm('Are you sure you want to mark this trend as complete?')) {
      markTrendComplete(trendId);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;
    
    try {
      setIsSearching(true);
      setLoading(true);
      
      const searchResults = await apiService.searchTrends(searchTerm);
      
      // Merge search results with existing trends, avoiding duplicates
      const existingIds = new Set(trends.map(t => t.title.toLowerCase()));
      const newTrends = searchResults.filter(trend => 
        !existingIds.has(trend.title.toLowerCase())
      );
      
      if (newTrends.length > 0) {
        setTrends([...trends, ...newTrends]);
        console.log(`Added ${newTrends.length} new trends from search`);
      } else {
        console.log('No new trends found from search');
      }
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
      setLoading(false);
    }
  };

  const handleRefreshTrends = async () => {
    try {
      setLoading(true);
      const refreshedTrends = await apiService.refreshTrends();
      setTrends(refreshedTrends);
      console.log(`Refreshed ${refreshedTrends.length} trends from API`);
    } catch (error) {
      console.error('Failed to refresh trends:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Trending Topics</h1>
          <p className="text-gray-600 mt-2">
            Track and manage trending topics from around the world
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">{activeTrends.length} Active</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span className="text-sm text-gray-600">{completedTrends.length} Completed</span>
          </div>
          <button
            onClick={handleRefreshTrends}
            disabled={isLoading}
            className="flex items-center space-x-2 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Refresh trends from API"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search trends or enter keywords to find new trends..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            <button
              onClick={handleSearch}
              disabled={!searchTerm.trim() || isSearching}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSearching ? 'Searching...' : 'Search API'}
            </button>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'completed')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
            
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Countries</option>
              <option value="USA">USA</option>
              <option value="Australia">Australia</option>
              <option value="Mexico">Mexico</option>
              <option value="Canada">Canada</option>
            </select>
            
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="technology">Technology</option>
              <option value="culture">Culture</option>
              <option value="entertainment">Entertainment</option>
              <option value="social">Social</option>
              <option value="news">News</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Filter className="w-4 h-4" />
            <span>{filteredTrends.length} trends found</span>
          </div>
        </div>
      </div>

      {/* Trends Grid */}
      <div className="grid-responsive">
        {filteredTrends.map((trend) => (
          <div
            key={trend.id}
            className={`card card-hover ${
              trend.isCompleted ? 'opacity-75 bg-gray-50' : ''
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(trend.category)}`}>
                  {trend.category}
                </span>
                <span className="text-2xl">{getCountryFlag(trend.country)}</span>
              </div>
              
              {trend.isCompleted ? (
                <div className="flex items-center space-x-2 text-success-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Completed</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-warning-600">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm font-medium">Active</span>
                </div>
              )}
            </div>

            {/* Content */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{trend.title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-3">{trend.description}</p>
            
            {/* Tags */}
            <div className="mb-4">
              {trend.tags.map((tag, index) => (
                <span key={index} className="tag mr-2 mb-2">
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>Score: {trend.trendingScore}</span>
                </div>
                <span>•</span>
                <span className="text-sm text-gray-500">
                  {trend.createdAt && !isNaN(new Date(trend.createdAt).getTime()) 
                    ? formatDistanceToNow(new Date(trend.createdAt), { addSuffix: true })
                    : 'Recently'
                  }
                </span>
              </div>
              
              {!trend.isCompleted && (
                <button
                  onClick={() => handleMarkComplete(trend.id)}
                  className="btn-success text-sm"
                >
                  Mark Complete
                </button>
              )}
            </div>

            {/* Completion Info */}
            {trend.isCompleted && trend.completedAt && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Completed {trend.completedAt && !isNaN(new Date(trend.completedAt).getTime())
                    ? formatDistanceToNow(new Date(trend.completedAt), { addSuffix: true })
                    : 'recently'
                  }</span>
                  <span>Source: {trend.source}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTrends.length === 0 && (
        <div className="text-center py-12">
          <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No trends found</h3>
          <p className="text-gray-600">
            {searchTerm 
              ? `No trends found for "${searchTerm}". Try different keywords or use the search API to find new trends.`
              : 'Try adjusting your filters or search terms to find more trends.'
            }
          </p>
          {searchTerm && (
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="mt-4 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSearching ? 'Searching...' : 'Search API for New Trends'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default TrendsPage;
