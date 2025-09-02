import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store';
import { RefreshCw, TrendingUp, Calendar, Image, Archive } from 'lucide-react';

interface HeaderProps {
  onRefresh: () => Promise<void>;
}

const Header: React.FC<HeaderProps> = ({ onRefresh }) => {
  const { activeTab, setActiveTab, lastRefresh } = useAppStore();
  const location = useLocation();

  const formatLastRefresh = () => {
    if (!lastRefresh) return 'Never';
    
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - lastRefresh.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  const handleRefresh = async () => {
    try {
      await onRefresh();
    } catch (error) {
      console.error('Error refreshing data:', error);
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Trend Events Platform</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-1">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === '/'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('trends')}
            >
              Dashboard
            </Link>
            <Link
              to="/trends"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === '/trends'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('trends')}
            >
              Trends
            </Link>
            <Link
              to="/events"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === '/events'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('events')}
            >
              Events
            </Link>
            <Link
              to="/prompts"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === '/prompts'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('prompts')}
            >
              Prompts
            </Link>
            <Link
              to="/archive"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === '/archive'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('archive')}
            >
              Archive
            </Link>
          </nav>

          {/* Refresh Button and Status */}
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              Last refresh: {formatLastRefresh()}
            </div>
            <button
              onClick={handleRefresh}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
