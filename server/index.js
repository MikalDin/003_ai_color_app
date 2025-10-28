cat > index.js << 'EOF'
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Your Vite frontend
  credentials: true
}));
app.use(express.json());

// Rate limiting (basic version)
const requestCounts = new Map();
const RATE_LIMIT = 10; // requests per minute
const RATE_WINDOW = 60000; // 1 minute

function checkRateLimit(ip) {
  const now = Date.now();
  const userRequests = requestCounts.get(ip) || [];
  
  // Remove old requests outside the window
  const recentRequests = userRequests.filter(time => now - time < RATE_WINDOW);
  
  if (recentRequests.length >= RATE_LIMIT) {
    return false;
  }
  
  recentRequests.push(now);
  requestCounts.set(ip, recentRequests);
  return true;
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Main API endpoint for AI generation
app.post('/api/generate', async (req, res) => {
  const clientIp = req.ip || req.connection.remoteAddress;
  
  // Rate limiting check
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({ 
      error: 'Too many requests. Please wait a minute.' 
    });
  }
  
  const { prompt } = req.body;
  
  // Validation
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Invalid prompt' });
  }
  
  if (prompt.length > 500) {
    return res.status(400).json({ error: 'Prompt too long (max 500 characters)' });
  }
  
  // Check if API key is configured
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('❌ ANTHROPIC_API_KEY not set in environment');
    return res.status(500).json({ error: 'Server configuration error' });
  }
  
  console.log(`📝 Request from ${clientIp}: "${prompt.substring(0, 50)}..."`);
  
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: `Create a simple SVG outline drawing of "${prompt}" suitable for a coloring book. 

Requirements:
- SVG dimensions: 8000x6000
- Use only black strokes (stroke="black")
- No fills (fill="none")
- Stroke width: 30-40px
- Simple, bold outlines
- Clear areas to color in
- Child-friendly design

Respond with ONLY the complete SVG code starting with <svg> tag, no markdown, no explanations.`
          }
        ]
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ Anthropic API error:', response.status, errorData);
      return res.status(response.status).json({ 
        error: `AI service error: ${errorData.error?.message || 'Unknown error'}` 
      });
    }
    
    const data = await response.json();
    console.log('✅ Successfully generated SVG');
    
    // Return the full response to frontend
    res.json(data);
    
  } catch (error) {
    console.error('❌ Server error:', error);
    res.status(500).json({ 
      error: 'Failed to generate image. Please try again.' 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`
🚀 Backend server running!
📍 Port: ${PORT}
🔒 API Key: ${process.env.ANTHROPIC_API_KEY ? '✅ Loaded' : '❌ Missing'}
🌐 CORS: http://localhost:5173
⏰ Rate limit: ${RATE_LIMIT} requests per minute
  `);
});
EOF