import React, { useState, useRef } from 'react';
import * as tf from '@tensorflow/tfjs';
import { Upload, Search, Download, AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';

const ModelPage = () => {
  const [prediction, setPrediction] = useState(null);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generatedImg, setGeneratedImg] = useState(null);
  
  const imgRef = useRef();
  const canvasRef = useRef();

  // Your exact JSON mapping labels
  const classes = {
    0: "cotton_Cotton_plant_disease",
    1: "Mustard: Not Ready",
    2: "Mustard: Ready for Harvest",
    3: "Rice: Bacterial Leaf Blight",
    4: "Rice: Brown Spot",
    5: "Rice: Healthy Leaf",
    6: "Rice: Leaf Blast",
    7: "Rice: Leaf Scald",
    8: "Rice: Sheath Blight",
    9: "Wheat: Brown Rust",
    10: "Wheat: Healthy",
    11: "Wheat: Loose Smut",
    12: "Wheat: Septoria",
    13: "Wheat: Yellow Rust"
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
      setPrediction(null);
      setGeneratedImg(null);
    }
  };

  const runInference = async () => {
    if (!imgRef.current) return;
    setLoading(true);
    
    try {
      // 1. Load the Graph Model (Ensure files are in public/model/)
      const model = await tf.loadGraphModel('/model/model.json');
      
      // 2. Pre-process Image (224x224 is standard for MobileNetV2)
      const tensor = tf.tidy(() => {
        return tf.browser.fromPixels(imgRef.current)
          .resizeNearestNeighbor([224, 224])
          .toFloat()
          .div(tf.scalar(255.0))
          .expandDims();
      });

      // 3. Predict
      const result = await model.execute(tensor);
      const data = await result.data();
      const maxIdx = data.indexOf(Math.max(...data));
      
      const detected = classes[maxIdx] || "Unknown Condition";
      setPrediction(detected);
// ... after setPrediction(detected)
const event = new CustomEvent('diseaseDetected', { detail: { disease: detected } });
window.dispatchEvent(event);
      // 4. Generate the Diagnostic Image
      generateResultImage(detected);

      // Cleanup
      tensor.dispose();
      result.dispose();
    } catch (err) {
      console.error("AI Error:", err);
      alert("Analysis failed. Verify model files (model.json and .bin) are in 'public/model/'");
    }
    setLoading(false);
  };

  const generateResultImage = (label) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = imgRef.current;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    // Draw base image
    ctx.drawImage(img, 0, 0);

    // Styling logic: Green for Healthy/Ready, Red for Disease
    const isHealthy = label.toLowerCase().includes('healthy') || label.toLowerCase().includes('siap_panen');
    ctx.fillStyle = isHealthy ? 'rgba(45, 90, 39, 0.85)' : 'rgba(185, 28, 28, 0.85)';
    
    // Draw Footer Bar
    const barHeight = canvas.height * 0.15;
    ctx.fillRect(0, canvas.height - barHeight, canvas.width, barHeight);

    // Draw Text
    ctx.fillStyle = 'white';
    ctx.font = `bold ${Math.floor(canvas.width * 0.05)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText(label.toUpperCase(), canvas.width / 2, canvas.height - (barHeight / 2.5));

    setGeneratedImg(canvas.toDataURL('image/jpeg'));
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: 'var(--primary-green)', fontSize: '2.5rem' }}>Khet-AI Vision Engine</h1>
        <p>AI-Powered Crop Diagnostics for Punjab Farmers</p>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        
        {/* Upload Column */}
        <div className="card-agri" style={{ textAlign: 'center' }}>
          <h3 style={{ marginBottom: '20px' }}>Step 1: Upload Photo</h3>
          <div style={{ minHeight: '300px', border: '2px dashed #ccc', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fafafa', marginBottom: '20px', overflow: 'hidden' }}>
            {image ? (
              <img ref={imgRef} src={image} alt="Upload" style={{ width: '100%', height: 'auto' }} />
            ) : (
              <Upload size={60} color="#ccc" />
            )}
          </div>
          <input type="file" accept="image/*" onChange={handleImageChange} style={{ marginBottom: '20px' }} />
          <button onClick={runInference} className="btn-agri" style={{ width: '100%', padding: '15px' }} disabled={!image || loading}>
            {loading ? <RefreshCw className="animate-spin" /> : "Run AI Diagnosis"}
          </button>
        </div>

        {/* Report Column */}
        <div className="card-agri">
          <h3 style={{ marginBottom: '20px' }}>Step 2: Analysis Report</h3>
          {prediction ? (
            <div style={{ textAlign: 'center' }}>
               <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
                {prediction.toLowerCase().includes('healthy') ? <CheckCircle size={32} color="#059669" /> : <AlertCircle size={32} color="#dc2626" />}
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{prediction}</h2>
              </div>
              
              <img src={generatedImg} alt="Diagnostic Result" style={{ width: '100%', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              
              <div style={{ marginTop: '20px' }}>
                <a href={generatedImg} download={`KhetAI_Report_${prediction}.jpg`} className="btn-agri" style={{ textDecoration: 'none', backgroundColor: '#4a5568', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <Download size={18} /> Download Diagnostic Report
                </a>
              </div>
            </div>
          ) : (
            <div style={{ padding: '60px 0', color: '#888', textAlign: 'center' }}>
              <Search size={48} style={{ opacity: 0.2, marginBottom: '10px' }} />
              <p>Scan an image to generate a visual report</p>
            </div>
          )}
        </div>
      </div>

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

export default ModelPage;
