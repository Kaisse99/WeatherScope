import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

const API_KEY = "INSERT_API_KEY_HERE";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast(null);

    try {
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      if (!weatherRes.ok) throw new Error("City not found. Please check the name and try again.");

      const weatherData = await weatherRes.json();
      setWeather(weatherData);

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const forecastData = await forecastRes.json();
      setForecast(forecastData);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>WeatherScope</h1>
      <p className="subtitle">Real-time weather at your fingertips</p>

      <SearchBar onSearch={fetchWeather} />

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && !weather && (
        <p className="empty">Search for a city to get started</p>
      )}
      {weather && !loading && <WeatherCard weather={weather} />}
      {forecast && !loading && <ForecastList forecast={forecast} />}
    </div>
  );
}

export default App;