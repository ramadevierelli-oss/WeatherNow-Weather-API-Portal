require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());

const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY) {
    console.error('OPENWEATHER_API_KEY is not set');
    process.exit(1);
}

app.use(express.static(path.join(__dirname, '..')));

app.get('/api/weather', async (req, res) => {
   const { city, lat, lon } = req.query;
  if (!city && (!lat || !lon)) return res.status(400).json({ message: 'City is required' });
    try {
        const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
           params: { ...(city ? { q: city } : { lat, lon }), appid: API_KEY, units: 'metric' }
        });
        res.json(response.data);
    } catch (error) {
        res.status(404).json({ message: 'City not found' });
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log('Server running');
});
