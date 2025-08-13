# 🌤️ Weather App - MERN Stack

<div align="center">
  <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-6.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Express.js-4.18-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="License" />
</div>

<p align="center">
  A modern, responsive weather application built with MERN stack that provides real-time weather information, 5-day forecasts, and search history functionality.
</p>

<div align="center">
  
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen?style=for-the-badge)](your-demo-url-here)
[![GitHub Issues](https://img.shields.io/github/issues/yourusername/weather-app?style=for-the-badge)](https://github.com/yourusername/weather-app/issues)
[![GitHub Stars](https://img.shields.io/github/stars/yourusername/weather-app?style=for-the-badge)](https://github.com/yourusername/weather-app/stargazers)

</div>

## 📸 Screenshots

<div align="center">
  <img src="screenshots/main-interface.png" alt="Main Interface" width="700"/>
  <p><em>Main weather interface with current conditions</em></p>
  
  <img src="screenshots/forecast.png" alt="Weather Forecast" width="700"/>
  <p><em>5-day weather forecast view</em></p>
  
  <img src="screenshots/mobile.png" alt="Mobile View" width="300"/>
  <p><em>Responsive mobile interface</em></p>
</div>

## ✨ Features

- 🌡️ **Real-time Weather Data** - Get current weather conditions for any city
- 📅 **5-Day Forecast** - Extended weather predictions
- 🏙️ **City Search** - Search weather by city name with autocomplete
- 📚 **Search History** - Save and access previous searches
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile
- ⚡ **Fast Performance** - Optimized API calls and caching
- 🎨 **Modern UI/UX** - Clean and intuitive interface
- 🔒 **Error Handling** - Comprehensive error management
- 🌐 **RESTful API** - Well-structured backend API

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library with hooks
- **Axios** - HTTP client for API requests
- **React Icons** - Icon components
- **CSS3** - Modern styling with Flexbox/Grid

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### External APIs
- **OpenWeatherMap API** - Weather data provider

### Development Tools
- **Nodemon** - Development server
- **Cors** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (v4.4 or higher)
- [Git](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/hanif-alkahfy/weather-apps.git
   cd weather-apps
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**
   
   Create `.env` file in `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/weather-app
   OPENWEATHER_API_KEY=your_api_key_here
   NODE_ENV=development
   ```
   
   Create `.env` file in `client` directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. **Get OpenWeatherMap API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key
   - Add it to `server/.env`

6. **Start MongoDB**
   ```bash
   # For local MongoDB installation
   mongod
   
   # Or use MongoDB Atlas (cloud) - update MONGODB_URI accordingly
   ```

7. **Run the Application**
   
   Start the backend server:
   ```bash
   cd server
   npm run dev
   ```
   
   Start the frontend (in a new terminal):
   ```bash
   cd client
   npm start
   ```

8. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
weather-app/
├── client/                     # React Frontend
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── SearchBar.js
│   │   │   ├── WeatherCard.js
│   │   │   ├── Forecast.js
│   │   │   └── History.js
│   │   ├── services/           # API services
│   │   │   └── api.js
│   │   ├── utils/              # Utility functions
│   │   ├── App.js              # Main App component
│   │   ├── App.css             # Main stylesheet
│   │   └── index.js            # Entry point
│   ├── package.json
│   └── .env
├── server/                     # Node.js Backend
│   ├── controllers/            # Route controllers
│   │   ├── weatherController.js
│   │   └── historyController.js
│   ├── models/                 # Database models
│   │   └── SearchHistory.js
│   ├── routes/                 # API routes
│   │   ├── weather.js
│   │   └── history.js
│   ├── middleware/             # Custom middleware
│   │   └── errorHandler.js
│   ├── config/                 # Configuration files
│   │   └── database.js
│   ├── server.js               # Entry point
│   ├── package.json
│   └── .env
├── screenshots/                # Application screenshots
├── docs/                       # Documentation
├── .gitignore
├── LICENSE
└── README.md
```

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Weather Routes

##### Get Current Weather
```http
GET /weather/current/:city
```

**Parameters:**
- `city` (string) - City name (e.g., "Jakarta", "New York")

**Response:**
```json
{
  "success": true,
  "data": {
    "city": "Jakarta",
    "country": "ID",
    "temperature": 28,
    "description": "partly cloudy",
    "icon": "02d",
    "humidity": 75,
    "windSpeed": 5.2,
    "pressure": 1013,
    "feelsLike": 32,
    "coordinates": {
      "lat": -6.2088,
      "lon": 106.8456
    }
  }
}
```

##### Get Weather Forecast
```http
GET /weather/forecast?lat={latitude}&lon={longitude}
```

**Query Parameters:**
- `lat` (number) - Latitude
- `lon` (number) - Longitude

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "date": "Mon Nov 20 2023",
      "temperature": {
        "min": 24,
        "max": 31
      },
      "description": "light rain",
      "icon": "10d",
      "humidity": 80
    }
  ]
}
```

#### History Routes

##### Get Search History
```http
GET /history
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "653f1234567890abcdef1234",
      "city": "Jakarta",
      "country": "ID",
      "temperature": 28,
      "description": "partly cloudy",
      "searchedAt": "2023-11-20T10:30:00.000Z"
    }
  ]
}
```

##### Clear Search History
```http
DELETE /history
```

**Response:**
```json
{
  "success": true,
  "message": "Search history cleared"
}
```

## 🎨 Component Documentation

### SearchBar Component
Handles city search input with real-time validation.

**Props:**
- `onSearch` (function) - Callback when search is submitted
- `loading` (boolean) - Loading state

### WeatherCard Component
Displays current weather information with detailed metrics.

**Props:**
- `weatherData` (object) - Current weather data

### Forecast Component
Shows 5-day weather forecast in a horizontal layout.

**Props:**
- `forecastData` (array) - Array of forecast objects

### History Component
Displays search history with click-to-search functionality.

**Props:**
- `history` (array) - Array of search history items
- `onClearHistory` (function) - Clear history callback
- `onCityClick` (function) - City click callback

## 🔧 Configuration

### Environment Variables

#### Server (.env)
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/weather-app

# API Keys
OPENWEATHER_API_KEY=your_openweather_api_key

# Security (Optional)
JWT_SECRET=your_jwt_secret_for_future_auth
```

#### Client (.env)
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# App Configuration (Optional)
REACT_APP_NAME=Weather App
REACT_APP_VERSION=1.0.0
```

### Database Schema

#### SearchHistory Model
```javascript
{
  city: String,           // City name
  country: String,        // Country code
  coordinates: {
    lat: Number,          // Latitude
    lon: Number           // Longitude
  },
  temperature: Number,    // Temperature in Celsius
  description: String,    // Weather description
  searchedAt: Date       // Search timestamp
}
```

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Desktop** (1200px+) - Full layout with sidebar
- **Tablet** (768px - 1199px) - Stacked layout
- **Mobile** (< 768px) - Single column layout

### Breakpoints
```css
/* Tablet and below */
@media (max-width: 1199px) { }

/* Mobile and below */
@media (max-width: 767px) { }

/* Large screens */
@media (min-width: 1200px) { }
```

## 🧪 Testing

### Running Tests

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd client
npm test
```

### Test Coverage Areas
- API endpoint functionality
- Component rendering
- User interactions
- Error handling
- Data validation

## 🚀 Deployment

### Docker Deployment

1. **Create Dockerfile for Backend**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   EXPOSE 5000
   CMD ["npm", "start"]
   ```

2. **Create Dockerfile for Frontend**
   ```dockerfile
   FROM node:18-alpine as build
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build
   
   FROM nginx:alpine
   COPY --from=build /app/build /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

3. **Docker Compose**
   ```yaml
   version: '3.8'
   services:
     mongodb:
       image: mongo:6.0
       ports:
         - "27017:27017"
       volumes:
         - mongo-data:/data/db
     
     backend:
       build: ./server
       ports:
         - "5000:5000"
       depends_on:
         - mongodb
       environment:
         - MONGODB_URI=mongodb://mongodb:27017/weather-app
     
     frontend:
       build: ./client
       ports:
         - "3000:80"
       depends_on:
         - backend
   
   volumes:
     mongo-data:
   ```

### Heroku Deployment

1. **Prepare for deployment**
   ```bash
   # In root directory
   npm init -y
   ```

2. **Add to package.json**
   ```json
   {
     "scripts": {
       "dev": "concurrently \"npm run server\" \"npm run client\"",
       "start": "node server/server.js",
       "server": "cd server && npm run dev",
       "client": "cd client && npm start",
       "heroku-postbuild": "cd client && npm install && npm run build"
     }
   }
   ```

3. **Deploy**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### Vercel Deployment (Frontend Only)

```bash
cd client
npx vercel --prod
```

## 🔐 Security Considerations

- API key protection (server-side only)
- Input validation and sanitization
- Rate limiting implementation
- CORS configuration
- Helmet.js for security headers
- Environment variable protection

## 📈 Performance Optimization

- **API Caching** - Cache weather data for 10 minutes
- **Image Optimization** - Lazy loading for weather icons
- **Bundle Splitting** - Code splitting for React components
- **Database Indexing** - Index on searchedAt and city fields
- **Compression** - Gzip compression for API responses

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Add tests for new features**
5. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
6. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

### Code Style Guidelines

- Use ESLint and Prettier for code formatting
- Follow React best practices
- Write meaningful commit messages
- Add JSDoc comments for functions
- Maintain test coverage above 80%

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] New tests added for features
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
```

## 🐛 Troubleshooting

### Common Issues

#### MongoDB Connection Error
```bash
Error: MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running locally or check your MongoDB URI.

#### API Key Issues
```bash
Error: 401 Unauthorized - Invalid API key
```
**Solution:** Verify your OpenWeatherMap API key is correct and active.

#### Port Already in Use
```bash
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Kill the process using the port or use a different port.

#### CORS Errors
```bash
Access to fetch blocked by CORS policy
```
**Solution:** Ensure CORS is properly configured in your Express server.

### Debug Mode

Enable debug logging:
```bash
# Backend
DEBUG=weather-app:* npm run dev

# Frontend
REACT_APP_DEBUG=true npm start
```

## 📊 Monitoring and Analytics

### Health Check Endpoint
```http
GET /health
```

### Logging
- Request/Response logging with Morgan
- Error logging to files
- Performance metrics tracking

### Analytics Integration
```javascript
// Google Analytics (optional)
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <YourApp />
      <Analytics />
    </>
  );
}
```

## 🔮 Roadmap

### Version 1.1
- [ ] User authentication system
- [ ] Favorite cities functionality
- [ ] Weather alerts and notifications
- [ ] Dark/Light theme toggle

### Version 1.2
- [ ] Geolocation-based weather
- [ ] Weather maps integration
- [ ] Historical weather data
- [ ] Weather comparison tool

### Version 2.0
- [ ] Mobile app (React Native)
- [ ] Offline functionality (PWA)
- [ ] Weather widgets
- [ ] Social sharing features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2023 Your Name

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👥 Authors

- **Hanif Alkahfy** - *Initial work* - [hanif-alkahfy](https://github.com/hanif-alkahfy)

See also the list of [contributors](https://github.com/hanif-alkahfy/weather-app/contributors) who participated in this project.

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing weather data API
- [React Icons](https://react-icons.github.io/react-icons/) for beautiful icons
- [MongoDB](https://www.mongodb.com/) for database solutions
- [Express.js](https://expressjs.com/) for the web framework
- [Create React App](https://create-react-app.dev/) for project bootstrapping

---

<div align="center">
  <p>Made with ❤️ by Hannif Alkahfy</p>
  <p>
    <a href="https://github.com/hanif-alkahfy">GitHub</a> •
    <a href="https://linkedin.com/in/hanifalkahfy">LinkedIn</a> •
    <a href="https://yourwebsite.com">Website</a>
  </p>
</div>

---

⭐ **Star this repository if it helped you!** ⭐