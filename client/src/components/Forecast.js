import React from 'react';

const Forecast = ({ forecastData }) => {
  if (!forecastData || forecastData.length === 0) return null;

  return (
    <div className="forecast-container">
      <h3>5-Day Forecast</h3>
      <div className="forecast-list">
        {forecastData.map((day, index) => (
          <div key={index} className="forecast-item">
            <div className="forecast-date">
              {new Date(day.date).toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
            <img 
              src={`https://openweathermap.org/img/wn/${day.icon}.png`}
              alt={day.description}
              className="forecast-icon"
            />
            <div className="forecast-temps">
              <span className="temp-max">{day.temperature.max}°</span>
              <span className="temp-min">{day.temperature.min}°</span>
            </div>
            <div className="forecast-description">{day.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;