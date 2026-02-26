const express = require('express');
const router = express.Router();
const axios = require('axios'); // Make sure you ran 'npm install axios'

router.post('/', async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await axios.post(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      { 
        inputs: `<s>[INST] You are an expert Punjab Agricultural Advisor. Answer in 2 sentences: ${prompt} [/INST]`,
        options: { wait_for_model: true }
      },
      {
        headers: { 
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json" 
        }
      }
    );

    // Hugging Face returns an array
    const botText = response.data[0].generated_text.split("[/INST]").pop().trim();
    res.json({ text: botText });

  } catch (error) {
    console.error("AI Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Expert is currently offline." });
  }
});

module.exports = router;

