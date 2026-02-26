require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// 1. Initialize Database Connection
connectDB();

// 2. Global Middlewares
app.use(cors()); // Allows Frontend-Backend communication
app.use(express.json({ extended: false })); // Parses incoming JSON (limit set to false for standard use)

// 3. Define Routes
// Auth routes (Public: Login/Register)
app.use('/api/auth', require('./routes/auth'));

// Chat & Prediction routes (Protected: Requires JWT)
// Note: We apply the 'auth' middleware inside these route files to keep this file clean
app.use('/api/chat', require('./routes/chat'));

// 4. Global Error Handling Middleware (The "Safety Net")
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong on the server!",
    error: process.env.NODE_ENV === 'production' ? {} : err.message
  });
});

// 5. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Khet-AI Server running on http://localhost:${PORT}`);
    console.log(`🌾 Monitoring Punjab's Big Four: Wheat, Paddy, Cotton, Mustard`);
});