import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAppStore } from './store';
import { apiService } from './services/api';
import './App.css';

// Initialize Firebase
import './config/firebase';

// Components
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TrendsPage from './components/TrendsPage';
import EventsPage from './components/EventsPage';
import PromptsPage from './components/PromptsPage';
import ArchivePage from './components/ArchivePage';

const App: React.FC = () => {
  const { setTrends, setEvents, setLastRefresh } = useAppStore();

  const fetchData = async () => {
    try {
      const { trends, events } = await apiService.getTrendsAndEvents();
      setTrends(trends);
      setEvents(events);
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const refreshTrends = async () => {
    try {
      const trends = await apiService.refreshTrends();
      setTrends(trends);
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Error refreshing trends:', error);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Refresh trends every 8 hours
    const interval = setInterval(refreshTrends, 8 * 60 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <Header onRefresh={refreshTrends} />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/trends" element={<TrendsPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/prompts" element={<PromptsPage />} />
        <Route path="/archive" element={<ArchivePage />} />
      </Routes>
    </div>
  );
};

export default App;
