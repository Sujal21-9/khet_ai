import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import { Leaf, Smartphone, LogOut, X, UserCircle } from 'lucide-react';

const Navbar = ({ user, setUser }) => {
  const [showQR, setShowQR] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="nav-agri" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.5rem', fontWeight: 'bold' }}>
        <Leaf style={{ color: 'var(--accent-yellow)' }} /> Khet-AI
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <button onClick={() => setShowQR(true)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Smartphone size={18} /> Mobile
        </button>

        {!user ? (
          <Link to="/login" className="btn-agri" style={{ backgroundColor: 'var(--accent-yellow)', color: 'var(--primary-green)' }}>
            Login / Signup
          </Link>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Link to="/model" style={{ color: 'white', textDecoration: 'none' }}>Scan Crop</Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', borderLeft: '1px solid rgba(255,255,255,0.3)', paddingLeft: '15px' }}>
              <UserCircle size={20} />
              <span style={{ fontSize: '0.9rem' }}>{user.username}</span>
              <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', marginLeft: '10px' }}>
                <LogOut size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* QR Modal */}
      {showQR && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="card-agri" style={{ position: 'relative', textAlign: 'center', padding: '40px' }}>
            <button onClick={() => setShowQR(false)} style={{ position: 'absolute', top: '10px', right: '10px', border: 'none', background: 'none', cursor: 'pointer' }}><X /></button>
            <h3 style={{ marginBottom: '20px' }}>Scan for Field Mode</h3>
            <QRCodeCanvas value={window.location.href} size={200} />
            <p style={{ marginTop: '20px', fontSize: '0.8rem', color: '#666' }}>Open this on your mobile to use the camera</p>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;