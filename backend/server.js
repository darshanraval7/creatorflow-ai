// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai'); 

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// અહીં ફેરફાર કર્યો: GoogleGenAI નો સાચો ઉપયોગ
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY); 
const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

// 1. Gaming Title & SEO Generator Endpoint
app.post('/api/generate-gaming-seo', async (req, res) => {
  const { gameName, keywords } = req.body;

  if (!gameName) {
    return res.status(400).json({ error: 'Game name is required' });
  }

  const prompt = `You are an expert YouTube SEO specialist and Gaming Content Creator. 
  Based on the game "${gameName}" and keywords "${keywords || 'gameplay'}", generate:
  1. 3 highly engaging, click-worthy YouTube Video Titles.
  2. A detailed, SEO-optimized Video Description including timestamps placeholders and social handles.
  3. A list of 15 trending, high-search-volume tags/keywords comma-separated.
  Return the output in a clean, professional format.`;

  try {
    const result = await model.generateContent({ contents: [{ role: 'user', parts: [{ text: prompt }] }] });
const textResponse = await result.response.text(); // ✨ સાચી રીત
res.json({ success: true, data: textResponse });
  } catch (error) {
    console.error('Gemini Error:', error);
    res.status(500).json({ error: 'Failed to generate gaming SEO content.' });
  }
});

// 2. Telegram Affiliate Loot Deal Generator Endpoint
app.post('/api/generate-telegram-deal', async (req, res) => {
  const { productName, originalPrice, dealPrice, affiliateLink } = req.body;

  if (!productName || !dealPrice || !affiliateLink) {
    return res.status(400).json({ error: 'Product name, deal price, and link are required' });
  }

  const prompt = `You are a master of Telegram Affiliate Marketing. Create an extremely catchy, 
  high-conversion "Loot Deal" post for a Telegram channel.
  Product: ${productName}
  Original Price: ${originalPrice || 'Not specified'}
  Loot Price: ${dealPrice}
  Link: ${affiliateLink}
  
  Requirements:
  - Use attractive emojis (🔥, 🚨, 🛍️, 👇).
  - Create a sense of urgency (e.g., "Limited Time Offer!", "Price can change anytime!").
  - Keep it clean, bold key details, and make the call-to-action link highly visible.`;

  try {
    const result = await model.generateContent({ contents: [{ role: 'user', parts: [{ text: prompt }] }] });
const textResponse = await result.response.text(); // ✨ સાચી રીત
res.json({ success: true, data: textResponse });
  } catch (error) {
    console.error('Gemini Error:', error);
    res.status(500).json({ error: 'Failed to generate Telegram deal post.' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`CreatorFlow backend running beautifully on port ${PORT}`);
});