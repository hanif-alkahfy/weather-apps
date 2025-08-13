import React from 'react';
import { FaHistory, FaTrash } from 'react-icons/fa';

const History = ({ history, onClearHistory, onCityClick }) => {
  if (!history || history.length === 0) return null;

  return (
    <div className="history-container">
      <div className="history-header">
        <h3><FaHistory /> Search History</h3>
        <button onClick={onClearHistory} className="clear-button">
          <FaTrash /> Clear
        </button>
      </div>
      
      <div className="history-list">
        {history.map((item, index) => (
          <div 
            key={index} 
            className="history-item"
            onClick={() => onCityClick(item.city)}
          >
            <div className="history-info">
              <span className="history-city">{item.city}, {item.country}</span>
              <span className="history-temp">{item.temperature}°C</span>
            </div>
            <div className="history-time">
              {new Date(item.searchedAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;