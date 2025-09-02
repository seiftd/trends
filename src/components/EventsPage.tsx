import React, { useState, useMemo } from 'react';
import { useAppStore } from '../store';
import { CheckCircle, Clock, Calendar, Filter, Search, MapPin, CalendarDays } from 'lucide-react';
import { format, formatDistanceToNow, isAfter, isBefore, startOfDay } from 'date-fns';

const EventsPage: React.FC = () => {
  const { events, markEventComplete } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'calendar'>('grid');

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || 
                           (statusFilter === 'active' && !event.isCompleted) ||
                           (statusFilter === 'completed' && event.isCompleted);
      
      const matchesCountry = countryFilter === 'all' || event.country === countryFilter;
      const matchesType = typeFilter === 'all' || event.type === typeFilter;
      
      return matchesSearch && matchesStatus && matchesCountry && matchesType;
    });
  }, [events, searchTerm, statusFilter, countryFilter, typeFilter]);

  const activeEvents = events.filter(e => !e.isCompleted);
  const completedEvents = events.filter(e => e.isCompleted);
  const upcomingEvents = events.filter(e => !e.isCompleted && isAfter(new Date(e.startDate), startOfDay(new Date())));

  const getCountryFlag = (country: string) => {
    const flags: Record<string, string> = {
      'USA': '🇺🇸',
      'Australia': '🇦🇺',
      'Mexico': '🇲🇽',
      'Canada': '🇨🇦'
    };
    return flags[country] || '🌍';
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

  const getEventStatus = (event: any) => {
    const now = new Date();
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);
    
    if (event.isCompleted) return 'completed';
    if (isBefore(now, startDate)) return 'upcoming';
    if (isAfter(now, endDate)) return 'past';
    return 'ongoing';
  };

  const handleMarkComplete = (eventId: string) => {
    if (window.confirm('Are you sure you want to mark this event as complete?')) {
      markEventComplete(eventId);
    }
  };

  const renderCalendarView = () => {
    const months = [];
    const currentDate = new Date();
    
    for (let i = 0; i < 3; i++) {
      const monthDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 1);
      months.push(monthDate);
    }

    return (
      <div className="space-y-8">
        {months.map((monthDate) => {
          const monthEvents = filteredEvents.filter(event => {
            const eventDate = new Date(event.startDate);
            return eventDate.getMonth() === monthDate.getMonth() && 
                   eventDate.getFullYear() === monthDate.getFullYear();
          });

          return (
            <div key={monthDate.toISOString()} className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {format(monthDate, 'MMMM yyyy')}
              </h3>
              
              <div className="grid grid-cols-7 gap-1 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                    {day}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate() }, (_, i) => {
                  const day = i + 1;
                  const date = new Date(monthDate.getFullYear(), monthDate.getMonth(), day);
                  const dayEvents = monthEvents.filter(event => 
                    new Date(event.startDate).getDate() === day
                  );
                  
                  return (
                    <div key={day} className="min-h-[80px] p-1 border border-gray-100">
                      <div className="text-sm text-gray-900 mb-1">{day}</div>
                      {dayEvents.map((event, index) => (
                        <div
                          key={event.id}
                          className={`text-xs p-1 rounded mb-1 truncate ${
                            event.isCompleted 
                              ? 'bg-gray-200 text-gray-600' 
                              : 'bg-primary-100 text-primary-800'
                          }`}
                          title={event.title}
                        >
                          {event.title}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderGridView = () => (
    <div className="grid-responsive">
      {filteredEvents.map((event) => (
        <div
          key={event.id}
          className={`card card-hover ${
            event.isCompleted ? 'opacity-75 bg-gray-50' : ''
          }`}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event.type)}`}>
                {event.type}
              </span>
              <span className="text-2xl">{getCountryFlag(event.country)}</span>
            </div>
            
            {event.isCompleted ? (
              <div className="flex items-center space-x-2 text-success-600">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Completed</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-warning-600">
                <Clock className="w-5 h-5" />
                <span className="text-sm font-medium">
                  {getEventStatus(event) === 'upcoming' ? 'Upcoming' : 
                   getEventStatus(event) === 'ongoing' ? 'Ongoing' : 'Past'}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
          <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
          
          {/* Tags */}
          <div className="mb-4">
            {event.tags.map((tag, index) => (
              <span key={index} className="tag mr-2 mb-2">
                {tag}
              </span>
            ))}
          </div>

          {/* Date and Location */}
          <div className="space-y-2 mb-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>
                {format(new Date(event.startDate), 'MMM dd, yyyy')}
                {event.startDate !== event.endDate && 
                  ` - ${format(new Date(event.endDate), 'MMM dd, yyyy')}`}
              </span>
            </div>
            {event.location && (
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{event.location}</span>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500">
                {getEventStatus(event) === 'upcoming' && (
                  <span>Starts {event.startDate && !isNaN(new Date(event.startDate).getTime())
                    ? formatDistanceToNow(new Date(event.startDate), { addSuffix: true })
                    : 'soon'
                  }</span>
                )}
                {getEventStatus(event) === 'ongoing' && (
                  <span>Ends {event.endDate && !isNaN(new Date(event.endDate).getTime())
                    ? formatDistanceToNow(new Date(event.endDate), { addSuffix: true })
                    : 'soon'
                  }</span>
                )}
                {getEventStatus(event) === 'past' && (
                  <span>Ended {event.endDate && !isNaN(new Date(event.endDate).getTime())
                    ? formatDistanceToNow(new Date(event.endDate), { addSuffix: true })
                    : 'recently'
                  }</span>
                )}
              </div>
            
            {!event.isCompleted && (
              <button
                onClick={() => handleMarkComplete(event.id)}
                className="btn-success text-sm"
              >
                Mark Complete
              </button>
            )}
          </div>

          {/* Completion Info */}
          {event.isCompleted && event.completedAt && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Completed {event.completedAt && !isNaN(new Date(event.completedAt).getTime())
                  ? formatDistanceToNow(new Date(event.completedAt), { addSuffix: true })
                  : 'recently'
                }</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Events & Holidays</h1>
          <p className="text-gray-600 mt-2">
            Track upcoming events, holidays, and festivals from around the world
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">{activeEvents.length} Active</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">{upcomingEvents.length} Upcoming</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span className="text-sm text-gray-600">{completedEvents.length} Completed</span>
          </div>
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
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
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
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="holiday">Holiday</option>
              <option value="festival">Festival</option>
              <option value="cultural">Cultural</option>
              <option value="sports">Sports</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              <span>{filteredEvents.length} events found</span>
            </div>
            
            <div className="flex border border-gray-300 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 text-sm font-medium ${
                  viewMode === 'grid'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-3 py-2 text-sm font-medium ${
                  viewMode === 'calendar'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Calendar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Events Content */}
      {viewMode === 'calendar' ? renderCalendarView() : renderGridView()}

      {/* Empty State */}
      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
          <p className="text-gray-600">
            Try adjusting your filters or search terms to find more events.
          </p>
        </div>
      )}
    </div>
  );
};

export default EventsPage;
