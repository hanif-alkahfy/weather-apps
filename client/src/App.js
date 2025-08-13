import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import History from './components/History';
import { weatherAPI, historyAPI } from './services/api';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const response = await historyAPI.getHistory();
      setHistory(response.data.data);
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  };

  const searchWeather = async (city) => {
    setLoading(true);
    setError('');
    
    try {
      // Get current weather
      const weatherResponse = await weatherAPI.getCurrentWeather(city);
      const weather = weatherResponse.data.data;
      setWeatherData(weather);
      
      // Get forecast
      const forecastResponse = await weatherAPI.getForecast(
        weather.coordinates.lat, 
        weather.coordinates.lon
      );
      setForecastData(forecastResponse.data.data);
      
      // Reload history
      loadHistory();
    } catch (error) {
      setError(
        error.response?.data?.message || 'Failed to fetch weather data'
      );
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    try {
      await historyAPI.clearHistory();
      setHistory([]);
    } catch (error) {
      console.error('Failed to clear history:', error);
    }
  };

  const handleHistoryClick = (city) => {
    searchWeather(city);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Weather App</h1>
        <p>Get real-time weather information for any city</p>
      </header>
      
      <main className="app-main">
        <SearchBar onSearch={searchWeather} loading={loading} />
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        {loading && (
          <div className="loading">
            Loading weather data...
          </div>
        )}
        
        <div className="content-grid">
          <div className="weather-section">
            <WeatherCard weatherData={weatherData} />
            <Forecast forecastData={forecastData} />
          </div>
          
          <div className="sidebar">
            <History 
              history={history}
              onClearHistory={clearHistory}
              onCityClick={handleHistoryClick}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;