import React, { useState, useEffect } from 'react';
import PersonalLandingPage from './components/PersonalLandingPage';
import AdminPanel from './components/AdminPanel';

interface Lead {
  id: string;
  gender: string;
  age: string;
  intent: string[];
  email: string;
  timestamp: string;
}

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'admin'>('landing');
  const [leads, setLeads] = useState<Lead[]>([]);

  // Load leads from localStorage on component mount
  useEffect(() => {
    const savedLeads = localStorage.getItem('dating-leads');
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    }
  }, []);

  // Save leads to localStorage whenever leads change
  useEffect(() => {
    localStorage.setItem('dating-leads', JSON.stringify(leads));
  }, [leads]);

  const handleLeadSubmit = (leadData: Omit<Lead, 'id' | 'timestamp'>) => {
    const newLead: Lead = {
      ...leadData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    
    setLeads(prev => [newLead, ...prev]);
  };

  // Admin access via URL hash (simple approach for demo)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setCurrentView('admin');
      } else {
        setCurrentView('landing');
      }
    };

    handleHashChange(); // Check initial hash
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleBackToLanding = () => {
    window.location.hash = '';
    setCurrentView('landing');
  };

  if (currentView === 'admin') {
    return <AdminPanel leads={leads} onBackToLanding={handleBackToLanding} />;
  }

  return <PersonalLandingPage onLeadSubmit={handleLeadSubmit} />;
}

export default App;