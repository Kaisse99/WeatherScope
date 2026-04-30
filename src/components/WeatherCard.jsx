function WeatherCard({ weather }) {
  const { name, sys, main, weather: conditions, wind } = weather;
  const condition = conditions[0];

  return (
    <div className="weather-card">
      <h2>{name}, {sys.country}</h2>
      <p className="temp">{Math.round(main.temp)}°C</p>
      <p className="description">
        {condition.description.charAt(0).toUpperCase() + condition.description.slice(1)}
      </p>
      <div className="details">
        <span>Humidity: {main.humidity}%</span>
        <span>Wind: {wind.speed} m/s</span>
        <span>Feels like: {Math.round(main.feels_like)}°C</span>
        <span>High: {Math.round(main.temp_max)}° / Low: {Math.round(main.temp_min)}°</span>
      </div>
    </div>
  );
}

export default WeatherCard;