function ForecastList({ forecast }) {
  const daily = forecast.list.filter((entry) =>
    entry.dt_txt.includes("12:00:00")
  );

  const formatDate = (dtTxt) =>
    new Date(dtTxt).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

  return (
    <div className="forecast-section">
      <h3>5-Day Forecast</h3>
      <div className="forecast-list">
        {daily.map((entry) => (
          <div key={entry.dt} className="forecast-card">
            <p className="forecast-date">{formatDate(entry.dt_txt)}</p>
            <p className="forecast-temp">{Math.round(entry.main.temp)}°C</p>
            <p className="forecast-desc">{entry.weather[0].description}</p>
            <p>{entry.main.humidity}%</p>
            <p>{entry.wind.speed} m/s</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ForecastList;