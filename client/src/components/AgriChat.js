import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Loader2 } from 'lucide-react';

/** * 🏥 Disease Database 
 * Moved outside component to prevent re-renders and ESLint dependency warnings.
 * Keys match your JSON labels precisely.
 */
const diseaseDatabase = {
  "cotton_cotton_plant_disease": "Cotton Plant Disease detected. Please provide more details or upload a clearer image for specific recommendations.",
  "mustard_belum_siap": "Your mustard crop is currently in the growth stage and is not yet ready for harvest. Ensure proper irrigation and monitor for aphid attacks.",
  "mustard_siap_panen": "The mustard crop is ready! Harvest when 75% of the pods turn golden yellow. Ensure threshing is done at a moisture level of 8-10%.",
  "rice_bacterial_leaf_blight": "Bacterial Leaf Blight: Avoid excess nitrogen. Spray Streptocycline (6g) + Copper Oxychloride (500g) in 200L water per acre as per PAU guidelines.",
  "rice_brown_spot": "Brown Spot: Often indicates soil nutrient deficiency. Apply Manganese Sulphate and ensure the field is not kept dry for long periods.",
  "rice_healthy_rice_leaf": "Your rice crop looks healthy! Continue regular monitoring and maintain consistent standing water levels (2-5cm).",
  "rice_leaf_blast": "Leaf Blast: Apply Tricyclazole 75 WP @ 0.6g/liter. Avoid applying urea in the evening to reduce humidity-based fungal growth.",
  "rice_leaf_scald": "Leaf Scald: A fungal disease. Use seed treatment for next season. Currently, apply Carbendazim if the infection covers more than 10% of leaf area.",
  "rice_sheath_blight": "Sheath Blight: Keep the bunds clean. Apply Hexaconazole 5% EC @ 200ml in 200L of water per acre.",
  "wheat_brown_rust": "Brown Rust: Thrives in warmer temperatures (20-30°C). Spray Tilt 25 EC (Propiconazole) @ 200ml per acre immediately.",
  "wheat_healthy": "Excellent! Your wheat crop is healthy. Keep an eye out for Yellow Rust during the foggy morning periods.",
  "wheat_loose_smut": "Loose Smut: This is an internally seed-borne disease. Note this for next year and use treated seeds (Carboxin/Tebuconazole). Affected ears should be removed in bags and destroyed.",
  "wheat_septoria": "Septoria Leaf Blotch: Usually appears on lower leaves first. If it spreads, apply a triazole-based fungicide like Propiconazole.",
  "wheat_yellow_rust": "URGENT - Yellow Rust detected: Look for yellow powdery stripes. Spray Propiconazole 25 EC (Tilt) @ 200ml in 200L water per acre immediately to prevent spread."
};

const AgriChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Sat Sri Akal! I am your Khet-AI Assistant. How can I help with your crops today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef();

  // 📡 Effect 1: Listen for detections from ModelPage.js
  useEffect(() => {
    const handleDetection = (event) => {
      const detectedDisease = event.detail.disease; // e.g., "wheat_Yellow_rust"
      const dbKey = detectedDisease.toLowerCase();
      
      const treatment = diseaseDatabase[dbKey] || `I detected ${detectedDisease}. How can I help you manage this?`;
      
      setIsOpen(true); // Auto-open chat
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: `🚨 NEW DIAGNOSIS 🚨\n\nTarget: ${detectedDisease.replace(/_/g, ' ')}\n\nRecommendation: ${treatment}` 
      }]);
    };

    window.addEventListener('diseaseDetected', handleDetection);
    return () => window.removeEventListener('diseaseDetected', handleDetection);
  }, []);

  // 📜 Effect 2: Auto-scroll to bottom on new messages
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message to UI
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    
    // ⚡ STEP 1: Local Check (Instant)
    const userSearchKey = input.toLowerCase().replace(/ /g, "_");
    const foundKey = Object.keys(diseaseDatabase).find(key => userSearchKey.includes(key));
    
    if (foundKey) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'bot', text: diseaseDatabase[foundKey] }]);
      }, 500);
      setInput("");
      return;
    }

    // 🤖 STEP 2: External AI Check (via Backend Proxy)
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await response.json();
      
      if (data.text) {
        setMessages(prev => [...prev, { role: 'bot', text: data.text }]);
      } else {
        setMessages(prev => [...prev, { role: 'bot', text: "Our expert is currently offline. Please try again later." }]);
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Connection error. Make sure your server is running!" }]);
    }
    setIsTyping(false);
  };

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
      {/* 🟢 Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#2d5a27', color: 'white', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', transition: 'transform 0.2s' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <MessageCircle size={30} style={{ margin: '0 auto' }} />
        </button>
      )}

      {/* 🟢 Chat Window */}
      {isOpen && (
        <div style={{ width: '350px', height: '500px', display: 'flex', flexDirection: 'column', backgroundColor: 'white', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.25)', border: '1px solid #eee' }}>
          
          {/* Header */}
          <div style={{ padding: '15px', backgroundColor: '#2d5a27', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', backgroundColor: '#4ade80', borderRadius: '50%' }}></div>
              <span style={{ fontWeight: 'bold', fontSize: '1rem' }}>Khet-AI Advisor</span>
            </div>
            <X size={20} onClick={() => setIsOpen(false)} style={{ cursor: 'pointer', opacity: 0.8 }} />
          </div>

          {/* Messages Area */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '15px', backgroundColor: '#fdfdfd', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                <div style={{ 
                  padding: '10px 14px', 
                  borderRadius: '15px', 
                  fontSize: '0.92rem',
                  lineHeight: '1.4',
                  whiteSpace: 'pre-wrap',
                  backgroundColor: msg.role === 'user' ? '#2d5a27' : '#f0f0f0',
                  color: msg.role === 'user' ? 'white' : '#333',
                  borderBottomRightRadius: msg.role === 'user' ? '2px' : '15px',
                  borderBottomLeftRadius: msg.role === 'bot' ? '2px' : '15px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ alignSelf: 'flex-start', color: '#888', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Loader2 size={14} className="animate-spin" /> Expert is typing...
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} style={{ padding: '12px', borderTop: '1px solid #eee', display: 'flex', gap: '8px', backgroundColor: 'white' }}>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              style={{ flex: 1, padding: '10px', borderRadius: '20px', border: '1px solid #ddd', outline: 'none', fontSize: '0.9rem' }}
            />
            <button 
              type="submit" 
              style={{ width: '40px', height: '40px', backgroundColor: '#2d5a27', color: 'white', border: 'none', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AgriChat;