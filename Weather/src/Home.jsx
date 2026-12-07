
import { useState } from 'react';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState('metric');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function searchWeather(e) {
    e.preventDefault();

    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Weather information not found.');
      }

      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="weather-dashboard">
      <h1>Weather Dashboard</h1>
      <p>Check live weather information around the world.</p>

      <form onSubmit={searchWeather}>
        <label>Select City</label>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <label>Temperature Unit</label>
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="metric">Celsius (°C)</option>
          <option value="imperial">Fahrenheit (°F)</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Search Weather'}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {weather && (
        <div className="weather-result">
          <h2>{weather.name}, {weather.sys.country}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />

          <h1>
            {Math.round(weather.main.temp)}
            {unit === 'metric' ? '°C' : '°F'}
          </h1>

          <h3>{weather.weather[0].description}</h3>

          <div className="weather-details">
            <p>Feels Like: {Math.round(weather.main.feels_like)}°</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind Speed: {weather.wind.speed}</p>
            <p>Pressure: {weather.main.pressure} hPa</p>
          </div>
        </div>
      )}

      <footer>
        Weather information provided by OpenWeatherMap.
      </footer>
    </div>
  );
}

export default Home;
