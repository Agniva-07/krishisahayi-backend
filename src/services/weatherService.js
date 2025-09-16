const axios = require('axios');

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

async function getWeatherByDistrict(district) {
    // Normally, you’d convert district to coordinates (lat/lon) using a geocoding API
    // For demo, use city name directly
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${district}&appid=${OPENWEATHER_API_KEY}&units=metric`;

    try {
        const response = await axios.get(url);
        const data = response.data;
        // Pick relevant info for frontend
        return {
            temperature: data.main.temp,
            weatherCondition: data.weather[0].main,
            description: data.weather[0].description,
            rainfall: data.rain ? data.rain['1h'] || 0 : 0,
            district: data.name
        };
    } catch (error) {
        // Fallback for error—return null or a default object
        return null;
    }
}

module.exports = { getWeatherByDistrict };
