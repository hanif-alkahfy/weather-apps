import React from 'react';
import { WiHumidity, WiStrongWind, WiBarometer, WiThermometer } from 'react-icons/wi';

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const {
    city,
    country,
    temperature,
    description,
    icon,
    humidity,
    windSpeed,
    pressure,
    feelsLike
  } = weatherData;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{city}, {country}</h2>
        <div className="weather-main">
          <img 
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={description}
            className="weather-icon"
          />
          <div className="temperature">
            <span className="temp-value">{temperature}°C</span>
            <span className="temp-description">{description}</span>
          </div>
        </div>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <WiThermometer className="detail-icon" />
          <span>Feels like: {feelsLike}°C</span>
        </div>
        <div className="detail-item">
          <WiHumidity className="detail-icon" />
          <span>Humidity: {humidity}%</span>
        </div>
        <div className="detail-item">
          <WiStrongWind className="detail-icon" />
          <span>Wind: {windSpeed} m/s</span>
        </div>
        <div className="detail-item">
          <WiBarometer className="detail-icon" />
          <span>Pressure: {pressure} hPa</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;