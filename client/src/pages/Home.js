import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Smartphone, MessageSquare } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section" style={{ padding: '80px 20px', textAlign: 'center', background: 'linear-gradient(rgba(45, 90, 39, 0.1), rgba(247, 243, 238, 1))' }}>
        <h1 style={{ fontSize: '3.5rem', color: 'var(--primary-green)', marginBottom: '20px' }}>
          Protecting Punjab's Harvest <br /> with Precision AI
        </h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 40px', color: '#4A5568' }}>
          Instantly detect diseases in <b>Wheat, Paddy, Cotton, and Mustard</b>. 
          Get expert advice from our PAU-trained AI chatbot in seconds.
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link to="/model" className="btn-agri" style={{ fontSize: '1.1rem', padding: '15px 40px' }}>
            Start Scanning Now
          </Link>
          <Link to="/login" style={{ padding: '15px 40px', color: 'var(--primary-green)', fontWeight: 'bold' }}>
            Learn More
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '40px', color: 'var(--primary-green)' }}>Why Khet-AI?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          
          <div className="card-agri text-center">
            <div style={{ color: 'var(--accent-yellow)', marginBottom: '15px' }}><ShieldCheck size={40} /></div>
            <h3>94% Accuracy</h3>
            <p>State-of-the-art deep learning model trained on local Punjab crop datasets.</p>
          </div>

          <div className="card-agri text-center">
            <div style={{ color: 'var(--accent-yellow)', marginBottom: '15px' }}><Smartphone size={40} /></div>
            <h3>Field Ready</h3>
            <p>Scan the QR code to use your mobile camera directly in the field.</p>
          </div>

          <div className="card-agri text-center">
            <div style={{ color: 'var(--accent-yellow)', marginBottom: '15px' }}><MessageSquare size={40} /></div>
            <h3>PAU Advisor</h3>
            <p>AI Chatbot providing treatment steps in English and Punjabi.</p>
          </div>

          <div className="card-agri text-center">
            <div style={{ color: 'var(--accent-yellow)', marginBottom: '15px' }}><Zap size={40} /></div>
            <h3>Instant Results</h3>
            <p>Zero waiting time. Get diagnosis and remedies immediately.</p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Home;