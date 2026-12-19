import "./WeatherMetrics.css";

function WeatherMetrics({ weather }) {
  const current = weather.current;
  const uv = weather.daily.uv_index_max[0];

  const metrics = [
    {
      name: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      icon: "💧",
      status: "Relative humidity",
    },
    {
      name: "Wind Speed",
      value: `${current.wind_speed_10m} km/h`,
      icon: "〰",
      status: "Current wind",
    },
    {
      name: "Pressure",
      value: `${Math.round(current.surface_pressure)} hPa`,
      icon: "◎",
      status: "Atmospheric pressure",
    },
    {
      name: "UV Index",
      value: uv.toFixed(1),
      icon: "☀",
      status: "Daily maximum",
    },
    {
      name: "Feels Like",
      value: `${Math.round(current.apparent_temperature)}°`,
      icon: "🌡️",
      status: "Apparent temperature",
    },
    {
      name: "Precipitation",
      value: `${current.precipitation} mm`,
      icon: "🌧️",
      status: "Current precipitation",
    },
  ];

  return (
    <section className="metrics-grid">
      {metrics.map((item) => (
        <div className="metric-card" key={item.name}>
          <div className="metric-heading">
            <span>{item.icon}</span>
            <p>{item.name}</p>
          </div>

          <h3>{item.value}</h3>
          <small>{item.status}</small>
        </div>
      ))}
    </section>
  );
}

export default WeatherMetrics;
