import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TrendsPage from './components/TrendsPage';
import EventsPage from './components/EventsPage';
import PromptsPage from './components/PromptsPage';
import ArchivePage from './components/ArchivePage';
import { useAppStore } from './store';
import { apiService } from './services/api';
import './App.css';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDjkUUBr2CCxCw0SNXh-JBAebKQZuNpEVo",
  authDomain: "trends-f2977.firebaseapp.com",
  projectId: "trends-f2977",
  storageBucket: "trends-f2977.firebasestorage.app",
  messagingSenderId: "747810220303",
  appId: "1:747810220303:web:2e9ed8f408a4303d0d367a",
  measurementId: "G-D3X02LQW9T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

function App() {
  const { trends, events, setTrends, setEvents, lastRefresh, setLastRefresh } = useAppStore();
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      console.log('🚀 Fetching real data from APIs...');
      
      // Fetch real trends from 4 countries
      const trendsData = await apiService.fetchRealTrends();
      setTrends(trendsData);
      console.log(`✅ Fetched ${trendsData.length} real trends from USA, Australia, Mexico, and Canada`);
      
      // Fetch events
      const eventsData = await apiService.fetchEvents();
      setEvents(eventsData);
      console.log(`✅ Fetched ${eventsData.length} events`);
      
      setLastRefresh(new Date());
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const refreshTrends = async () => {
    try {
      setLoading(true);
      const trendsData = await apiService.fetchRealTrends();
      setTrends(trendsData);
      setLastRefresh(new Date());
      setLoading(false);
    } catch (error) {
      console.error('Error refreshing trends:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Set up auto-refresh every 8 hours
    const interval = setInterval(fetchData, 8 * 60 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <div className="App">
        <Header onRefresh={refreshTrends} />
        <main className="container mx-auto px-4 py-8">
          {loading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-600">Loading real trends from USA, Australia, Mexico, and Canada...</p>
            </div>
          )}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/trends" element={<TrendsPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/prompts" element={<PromptsPage />} />
            <Route path="/archive" element={<ArchivePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
