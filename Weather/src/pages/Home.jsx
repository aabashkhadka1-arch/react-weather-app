import { useState, useEffect } from 'react';
import axios from 'axios';

const cities = [
  'Kathmandu',
  'London',
  'New York',
  'Tokyo',
  'Sydney',
  'Dubai'
];

function Home() {
  const [city, setCity] = useState('Kathmandu');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [unit, setUnit] = useState(
    () => localStorage.getItem('weatherUnit') || 'C'
  );

  useEffect(() => {
    localStorage.setItem('weatherUnit', unit);
  }, [unit]);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError('');

      try {
        const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

        if (!apiKey) {
          throw new Error('Please configure your API key.');
        }

        const response = await axios.get(
          'https://api.openweathermap.org/data/2.5/weather',
          {
            params: {
              q: city,
              appid: apiKey,
              units: 'metric'
            }
          }
        );

        setWeather(response.data);
      } catch (err) {
        setWeather(null);
        setError(
          err.response?.data?.message ||
          err.message ||
          'Unable to fetch weather information.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  const temperature = (value) => {
    if (unit === 'F') {
      return (value * 9 / 5 + 32).toFixed(1);
    }

    return value.toFixed(1);
  };

  return (
    <section className="weather-section">
      <div className="welcome">
        <h1>Weather Dashboard</h1>
        <p>Check live weather information around the world.</p>
      </div>

      <div className="controls">
        <div>
          <label htmlFor="city">Select City</label>

          <select
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="unit">Temperature Unit</label>

          <select
            id="unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          >
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
      </div>

      {loading && <p className="message">Loading weather data...</p>}

      {error && <p className="error">{error}</p>}

      {weather && !loading && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />

          <h1>
            {temperature(weather.main.temp)}°{unit}
          </h1>

          <p className="condition">
            {weather.weather[0].description}
          </p>

          <div className="weather-details">
            <div className="detail-box">
              <h3>Humidity</h3>
              <p>{weather.main.humidity}%</p>
            </div>

            <div className="detail-box">
              <h3>Feels Like</h3>
              <p>
                {temperature(weather.main.feels_like)}°{unit}
              </p>
            </div>

            <div className="detail-box">
              <h3>Wind Speed</h3>
              <p>{weather.wind.speed} m/s</p>
            </div>
          </div>
        </div>
      )}

      <p className="api-note">
        Weather information provided by OpenWeatherMap.
      </p>
    </section>
  );
}

export default Home;