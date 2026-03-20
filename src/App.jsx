import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Onboarding from './pages/Onboarding';
import AIProfileBuilder from './pages/AIProfileBuilder';
import CandidateDashboard from './pages/CandidateDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import RecruiterCandidateView from './pages/RecruiterCandidateView';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for user in localStorage for demo purposes
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  if (loading) return (
    <div className="loading-screen">
      <div className="loader"></div>
    </div>
  );

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage setUser={setUser} />} />
          <Route path="/signup" element={<SignupPage setUser={setUser} />} />
          
          <Route 
            path="/onboarding" 
            element={user ? <Onboarding user={user} /> : <Navigate to="/login" />} 
          />
          
          <Route 
            path="/profile-builder" 
            element={user ? <AIProfileBuilder user={user} /> : <Navigate to="/login" />} 
          />
          
          <Route 
            path="/dashboard" 
            element={user ? (
              user.role === 'recruiter' ? <RecruiterDashboard user={user} /> : <CandidateDashboard user={user} />
            ) : <Navigate to="/login" />} 
          />
          
          <Route 
             path="/recruiter/candidate/:id" 
             element={user && user.role === 'recruiter' ? <RecruiterCandidateView user={user} /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
