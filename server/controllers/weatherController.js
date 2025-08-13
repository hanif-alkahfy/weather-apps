const axios = require('axios');
const SearchHistory = require('../models/SearchHistory');

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

exports.getCurrentWeather = async (req, res) => {
  try {
    const { city } = req.params;
    
    // Get current weather
    const response = await axios.get(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    
    const weatherData = response.data;
    
    // Save to search history
    const historyEntry = new SearchHistory({
      city: weatherData.name,
      country: weatherData.sys.country,
      coordinates: {
        lat: weatherData.coord.lat,
        lon: weatherData.coord.lon
      },
      temperature: Math.round(weatherData.main.temp),
      description: weatherData.weather[0].description
    });
    
    await historyEntry.save();
    
    res.json({
      success: true,
      data: {
        city: weatherData.name,
        country: weatherData.sys.country,
        temperature: Math.round(weatherData.main.temp),
        description: weatherData.weather[0].description,
        icon: weatherData.weather[0].icon,
        humidity: weatherData.main.humidity,
        windSpeed: weatherData.wind.speed,
        pressure: weatherData.main.pressure,
        feelsLike: Math.round(weatherData.main.feels_like),
        coordinates: weatherData.coord
      }
    });
  } catch (error) {
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: 'City not found'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch weather data'
    });
  }
};

exports.getForecast = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    
    const response = await axios.get(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    const forecastData = response.data;
    
    // Process forecast data (get daily forecast)
    const dailyForecast = [];
    const processedDates = new Set();
    
    forecastData.list.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString();
      
      if (!processedDates.has(date) && dailyForecast.length < 5) {
        dailyForecast.push({
          date: date,
          temperature: {
            min: Math.round(item.main.temp_min),
            max: Math.round(item.main.temp_max)
          },
          description: item.weather[0].description,
          icon: item.weather[0].icon,
          humidity: item.main.humidity
        });
        processedDates.add(date);
      }
    });
    
    res.json({
      success: true,
      data: dailyForecast
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch forecast data'
    });
  }
};