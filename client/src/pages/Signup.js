import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserPlus, Mail, Lock, User } from 'lucide-react';

const Signup = ({ setUser }) => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Matches your backend: /api/auth/register
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      
      // Store user and token for session persistence
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('token', res.data.token);
      
      setUser(res.data.user);
      navigate('/model'); // Send them to the scanner after successful signup
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed. Try a different email.');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="card-agri" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <UserPlus size={40} color="var(--primary-green)" />
          <h2 style={{ color: 'var(--primary-green)' }}>Join Khet-AI</h2>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Protect your farm with AI expertise</p>
        </div>

        {error && (
          <div style={{ color: '#b91c1c', backgroundColor: '#fee2e2', padding: '10px', borderRadius: '5px', marginBottom: '15px', fontSize: '0.8rem', border: '1px solid #f87171' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px', fontSize: '0.9rem', fontWeight: 'bold' }}>
              <User size={14} /> Full Name
            </label>
            <input 
              type="text" 
              required 
              placeholder="e.g. Gurpreet Singh"
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} 
              onChange={(e) => setFormData({ ...formData, username: e.target.value })} 
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px', fontSize: '0.9rem', fontWeight: 'bold' }}>
              <Mail size={14} /> Email Address
            </label>
            <input 
              type="email" 
              required 
              placeholder="farmer@example.com"
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
            />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px', fontSize: '0.9rem', fontWeight: 'bold' }}>
              <Lock size={14} /> Password
            </label>
            <input 
              type="password" 
              required 
              placeholder="••••••••"
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} 
              onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
            />
          </div>
          <button type="submit" className="btn-agri" style={{ width: '100%', padding: '12px', fontSize: '1rem' }}>
            Create Farmer Account
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#4b5563' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary-green)', fontWeight: 'bold', textDecoration: 'none' }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;