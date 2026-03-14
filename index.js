const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json({ limit: '50mb' }));

app.post('/v1/chat/completions', async (req, res) => {
  const apiKey = req.headers.authorization?.replace('Bearer ', '');
  try {
    const response = await axios.post('https://tajikgpt.com/api/tj/chat', req.body, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    res.json(response.data);
  } catch (e) {
    res.status(e.response?.status || 500).json(e.response?.data || { error: e.message });
  }
});

app.get('/v1/models', async (req, res) => {
  const apiKey = req.headers.authorization?.replace('Bearer ', '');
  try {
    const response = await axios.get('https://tajikgpt.com/api/v1/models', {
      headers: { 'Authorization': `Bearer ${apiKey}` }
    });
    res.json(response.data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, () => console.log('Proxy running on port 3000'));
