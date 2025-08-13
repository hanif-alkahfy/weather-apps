import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const weatherAPI = {
  getCurrentWeather: (city) => api.get(`/weather/current/${city}`),
  getForecast: (lat, lon) => api.get(`/weather/forecast?lat=${lat}&lon=${lon}`),
};

export const historyAPI = {
  getHistory: () => api.get('/history'),
  clearHistory: () => api.delete('/history'),
};