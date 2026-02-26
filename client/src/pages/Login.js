import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogIn, Mail, Lock } from 'lucide-react';

const Login = ({ setUser }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      navigate('/model');
    } catch (err) {
      setError(err.response?.data?.msg || 'Invalid credentials');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="card-agri" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <LogIn size={40} color="var(--primary-green)" />
          <h2 style={{ color: 'var(--primary-green)' }}>Farmer Login</h2>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Welcome back to your field advisor</p>
        </div>

        {error && <div style={{ color: 'red', backgroundColor: '#fee2e2', padding: '10px', borderRadius: '5px', marginBottom: '15px', fontSize: '0.8rem' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}><Mail size={14} /> Email</label>
            <input type="email" required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}><Lock size={14} /> Password</label>
            <input type="password" required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }} 
              onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
          </div>
          <button type="submit" className="btn-agri" style={{ width: '100%' }}>Login</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
          New to Khet-AI? <Link to="/signup" style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;