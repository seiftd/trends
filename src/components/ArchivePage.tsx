import React, { useState, useMemo } from 'react';
import { useAppStore } from '../store';
import { Archive, Download, Search, Filter, TrendingUp, Calendar, CheckCircle, Clock } from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';

const ArchivePage: React.FC = () => {
  const { trends, events, designPrompts } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'trends' | 'events' | 'prompts'>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [dateRangeFilter, setDateRangeFilter] = useState<string>('all');

  const completedTrends = trends.filter(t => t.isCompleted);
  const completedEvents = events.filter(e => e.isCompleted);
  const usedPrompts = designPrompts.filter(p => p.isUsed);

  const filteredItems = useMemo(() => {
    let items: any[] = [];
    
    if (typeFilter === 'all' || typeFilter === 'trends') {
      items.push(...completedTrends.map(t => ({ ...t, type: 'trend' })));
    }
    if (typeFilter === 'all' || typeFilter === 'events') {
      items.push(...completedEvents.map(e => ({ ...e, type: 'event' })));
    }
    if (typeFilter === 'all' || typeFilter === 'prompts') {
      items.push(...usedPrompts.map(p => ({ ...p, type: 'prompt' })));
    }

    return items.filter(item => {
      const matchesSearch = item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.prompt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.tags?.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCountry = countryFilter === 'all' || item.country === countryFilter;
      
      let matchesDate = true;
      if (dateRangeFilter !== 'all') {
        const completionDate = item.completedAt || item.usedAt;
        const now = new Date();
        const itemDate = new Date(completionDate);
        
        switch (dateRangeFilter) {
          case 'week':
            matchesDate = (now.getTime() - itemDate.getTime()) <= 7 * 24 * 60 * 60 * 1000;
            break;
          case 'month':
            matchesDate = (now.getTime() - itemDate.getTime()) <= 30 * 24 * 60 * 60 * 1000;
            break;
          case 'quarter':
            matchesDate = (now.getTime() - itemDate.getTime()) <= 90 * 24 * 60 * 60 * 1000;
            break;
        }
      }
      
      return matchesSearch && matchesCountry && matchesDate;
    }).sort((a, b) => {
      const dateA = new Date(a.completedAt || a.usedAt);
      const dateB = new Date(b.completedAt || b.usedAt);
      return dateB.getTime() - dateA.getTime();
    });
  }, [completedTrends, completedEvents, usedPrompts, searchTerm, typeFilter, countryFilter, dateRangeFilter]);

  const getCountryFlag = (country: string) => {
    const flags: Record<string, string> = {
      'USA': '🇺🇸',
      'Australia': '🇦🇺',
      'Mexico': '🇲🇽',
      'Canada': '🇨🇦'
    };
    return flags[country] || '🌍';
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'trend':
        return <TrendingUp className="w-5 h-5 text-blue-600" />;
      case 'event':
        return <Calendar className="w-5 h-5 text-green-600" />;
      case 'prompt':
        return <CheckCircle className="w-5 h-5 text-purple-600" />;
      default:
        return <Archive className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'trend':
        return 'bg-blue-100 text-blue-800';
      case 'event':
        return 'bg-green-100 text-green-800';
      case 'prompt':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const exportArchive = () => {
    const exportData = {
      trends: completedTrends,
      events: completedEvents,
      prompts: usedPrompts,
      exportDate: new Date().toISOString(),
      totalItems: completedTrends.length + completedEvents.length + usedPrompts.length
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `archive-${format(new Date(), 'yyyy-MM-dd')}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getCompletionStats = () => {
    const totalCompleted = completedTrends.length + completedEvents.length + usedPrompts.length;
    const thisWeek = completedTrends.filter(t => {
      const completedDate = new Date(t.completedAt!);
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return completedDate > weekAgo;
    }).length + completedEvents.filter(e => {
      const completedDate = new Date(e.completedAt!);
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return completedDate > weekAgo;
    }).length + usedPrompts.filter(p => {
      const usedDate = new Date(p.usedAt!);
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return usedDate > weekAgo;
    }).length;

    return { totalCompleted, thisWeek };
  };

  const stats = getCompletionStats();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Archive</h1>
          <p className="text-gray-600 mt-2">
            View and manage completed trends, events, and used design prompts
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <button
            onClick={exportArchive}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Archive</span>
          </button>
        </div>
      </div>

      {/* Archive Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">{completedTrends.length}</div>
          <div className="text-sm text-gray-600">Completed Trends</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">{completedEvents.length}</div>
          <div className="text-sm text-gray-600">Completed Events</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">{usedPrompts.length}</div>
          <div className="text-sm text-gray-600">Used Prompts</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary-600 mb-2">{stats.thisWeek}</div>
          <div className="text-sm text-gray-600">This Week</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search archive..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'all' | 'trends' | 'events' | 'prompts')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="trends">Trends Only</option>
              <option value="events">Events Only</option>
              <option value="prompts">Prompts Only</option>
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
              value={dateRangeFilter}
              onChange={(e) => setDateRangeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Time</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Filter className="w-4 h-4" />
            <span>{filteredItems.length} items found</span>
          </div>
        </div>
      </div>

      {/* Archive Items */}
      <div className="grid-responsive">
        {filteredItems.map((item) => (
          <div key={`${item.type}-${item.id}`} className="card card-hover opacity-75 bg-gray-50">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                  {item.type}
                </span>
                {getTypeIcon(item.type)}
                {item.country && (
                  <span className="text-2xl">{getCountryFlag(item.country)}</span>
                )}
              </div>
              
              <div className="flex items-center space-x-2 text-success-600">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Completed</span>
              </div>
            </div>

            {/* Content */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
            {item.description && (
              <p className="text-gray-600 mb-4 line-clamp-3">{item.description}</p>
            )}
            {item.prompt && (
              <p className="text-gray-600 mb-4 line-clamp-3">{item.prompt}</p>
            )}
            
            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div className="mb-4">
                {item.tags.map((tag: string, index: number) => (
                  <span key={index} className="tag mr-2 mb-2">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Completion Info */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>
                    Completed {(item.completedAt || item.usedAt) && !isNaN(new Date(item.completedAt || item.usedAt).getTime())
                  ? formatDistanceToNow(new Date(item.completedAt || item.usedAt), { addSuffix: true })
                  : 'recently'
                }
                  </span>
                </div>
                <span>
                  {format(new Date(item.completedAt || item.usedAt), 'MMM dd, yyyy')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <Archive className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No archived items found</h3>
          <p className="text-gray-600">
            {stats.totalCompleted === 0 
              ? "Complete some trends or events to see them in the archive."
              : "Try adjusting your filters or search terms to find more items."
            }
          </p>
        </div>
      )}

      {/* Archive Summary */}
      {stats.totalCompleted > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Archive Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Completion Timeline</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>This Week:</span>
                  <span className="font-medium">{stats.thisWeek}</span>
                </div>
                <div className="flex justify-between">
                  <span>This Month:</span>
                  <span className="font-medium">
                    {completedTrends.filter(t => {
                      const completedDate = new Date(t.completedAt!);
                      const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
                      return completedDate > monthAgo;
                    }).length + completedEvents.filter(e => {
                      const completedDate = new Date(e.completedAt!);
                      const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
                      return completedDate > monthAgo;
                    }).length + usedPrompts.filter(p => {
                      const usedDate = new Date(p.usedAt!);
                      const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
                      return usedDate > monthAgo;
                    }).length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total:</span>
                  <span className="font-medium">{stats.totalCompleted}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Export Options</h3>
              <p className="text-sm text-gray-600 mb-3">
                Download your complete archive data for backup or analysis purposes.
              </p>
              <button
                onClick={exportArchive}
                className="btn-secondary text-sm"
              >
                <Download className="w-4 h-4 mr-2" />
                Export JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArchivePage;
