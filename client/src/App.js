import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

// Components & Pages
import AgriChat from './components/AgriChat';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ModelPage from './pages/ModelPage'; // Ensure you create this file next!

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in (persistence)
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  if (loading) return <div className="loader" style={{ textAlign: 'center', marginTop: '50px' }}>Loading Khet-AI...</div>;

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      
      <div className="main-content" style={{ minHeight: '80vh' }}>
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<Home />} />
          
          {/* Auth Routes: Redirect to /model if already logged in */}
          <Route 
            path="/login" 
            element={!user ? <Login setUser={setUser} /> : <Navigate to="/model" />} 
          />
          <Route 
            path="/signup" 
            element={!user ? <Signup setUser={setUser} /> : <Navigate to="/model" />} 
          />
          
          {/* Protected Route: Only logged in users can access the scanner */}
          <Route 
            path="/model" 
            element={user ? <ModelPage /> : <Navigate to="/login" />} 
          />

          {/* Fallback: Redirect any unknown path to Home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
      <AgriChat />
      <footer style={{ textAlign: 'center', padding: '40px 20px', color: '#666', fontSize: '0.9rem', borderTop: '1px solid #ddd', marginTop: '40px' }}>
        <p>© 2026 Khet-AI Punjab • Empowering Farmers with Precision AI</p>
        <p style={{ fontSize: '0.7rem', marginTop: '5px' }}>Developed for Punjab Agricultural Innovation Hackathon</p>
      </footer>
    </Router>
  );
}

export default App;