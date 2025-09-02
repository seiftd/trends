import React from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { TrendingUp, Calendar, Lightbulb, CheckCircle, Clock, MapPin } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const Dashboard: React.FC = () => {
  const { trends, events, completionStats, isLoading } = useAppStore();

  const recentTrends = trends.slice(0, 3);
  const upcomingEvents = events
    .filter(event => !event.isCompleted && new Date(event.startDate) > new Date())
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, 3);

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

  const getEventTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'holiday': 'bg-red-100 text-red-800',
      'festival': 'bg-yellow-100 text-yellow-800',
      'cultural': 'bg-purple-100 text-purple-800',
      'sports': 'bg-green-100 text-green-800',
      'other': 'bg-gray-100 text-gray-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Trend & Events Platform
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Track trending topics and upcoming events from USA, Australia, Mexico, and Canada. 
          Monitor your progress and generate design prompts for merchandise.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card card-hover">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Trends</p>
              <p className="text-2xl font-bold text-gray-900">
                {trends.filter(t => !t.isCompleted).length}
              </p>
            </div>
          </div>
        </div>

        <div className="card card-hover">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
              <p className="text-2xl font-bold text-gray-900">
                {events.filter(e => !e.isCompleted && new Date(e.startDate) > new Date()).length}
              </p>
            </div>
          </div>
        </div>

        <div className="card card-hover">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Lightbulb className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Design Prompts</p>
              <p className="text-2xl font-bold text-gray-900">
                {completionStats.totalTrends + completionStats.totalEvents}
              </p>
            </div>
          </div>
        </div>

        <div className="card card-hover">
          <div className="flex items-center">
            <div className="p-3 bg-success-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-success-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {completionStats.completionRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Trends */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recent Trends</h2>
          <Link to="/trends" className="btn-primary">
            View All Trends
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentTrends.map((trend) => (
            <div key={trend.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(trend.category)}`}>
                  {trend.category}
                </span>
                <span className="text-2xl">{getCountryFlag(trend.country)}</span>
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-2">{trend.title}</h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{trend.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Score: {trend.trendingScore}</span>
                <span>
                  {trend.createdAt && !isNaN(new Date(trend.createdAt).getTime()) 
                    ? formatDistanceToNow(new Date(trend.createdAt), { addSuffix: true })
                    : 'Recently'
                  }
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Upcoming Events</h2>
          <Link to="/events" className="btn-primary">
            View All Events
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event.type)}`}>
                  {event.type}
                </span>
                <span className="text-2xl">{getCountryFlag(event.country)}</span>
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-2">{event.title}</h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{event.description}</p>
              
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{new Date(event.startDate).toLocaleDateString()}</span>
                </div>
                {event.location && (
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{event.location}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/trends"
            className="flex items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors"
          >
            <div className="text-center">
              <TrendingUp className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Manage Trends</p>
              <p className="text-sm text-gray-600">Track and complete trending topics</p>
            </div>
          </Link>
          
          <Link
            to="/events"
            className="flex items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors"
          >
            <div className="text-center">
              <Calendar className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Manage Events</p>
              <p className="text-sm text-gray-600">Track upcoming events and holidays</p>
            </div>
          </Link>
          
          <Link
            to="/prompts"
            className="flex items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors"
          >
            <div className="text-center">
              <Lightbulb className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Generate Prompts</p>
              <p className="text-sm text-gray-600">Create design prompts for merchandise</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
