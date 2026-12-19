import getWeatherInfo from "../utils/getWeatherInfo";
import formatTime from "../utils/formatTime";
import "./ForecastPanel.css";

function ForecastPanel({ weather }) {
  const hourly = weather.hourly;
  const currentTime = weather.current.time;

  let startIndex = hourly.time.findIndex((time) => time >= currentTime);

  if (startIndex === -1) startIndex = 0;

  const forecast = hourly.time
    .slice(startIndex, startIndex + 6)
    .map((time, index) => {
      const i = startIndex + index;
      const info = getWeatherInfo(hourly.weather_code[i]);

      return {
        time,
        ...info,
        temp: hourly.temperature_2m[i],
        wind: hourly.wind_speed_10m[i],
        rain: hourly.precipitation_probability[i],
      };
    });

  return (
    <section className="forecast-panel">
      <div className="forecast-tabs">
        <div className="tab-list">
          <button className="active-tab">Today</button>
          <button>Tomorrow</button>
          <button>10 Days</button>
        </div>

        <button className="monthly-button">Monthly Cast</button>
      </div>

      <div className="forecast-list">
        {forecast.map((item) => (
          <div className="forecast-row" key={item.time}>
            <span className="forecast-icon">{item.icon}</span>

            <div className="forecast-condition">
              <small>{formatTime(item.time)}</small>
              <p>{item.condition}</p>
            </div>

            <h3>
              {Math.round(item.temp)}
              <sup>°C</sup>
            </h3>

            <div className="forecast-details">
              <span>Wind: {Math.round(item.wind)} km/h</span>
              <span>Rain: {item.rain ?? 0}%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ForecastPanel;
