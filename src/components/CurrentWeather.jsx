import getWeatherInfo from '../utils/getWeatherInfo';
import './CurrentWeather.css';
function CurrentWeather({ weather }) {
  const current = weather.current;
  const today = weather.daily;
  const info = getWeatherInfo(current.weather_code);

  return (
    <section className='current-card'>
      <div className='current-top'>
        <div>
          <p className='eyebrow'>CURRENT WEATHER</p>
          <h2>
            {weather.city}, {weather.country}
          </h2>
          <p className='muted'>Today's weather overview</p>
        </div>
      </div>

      <div className='temperature-area'>
        <span className='weather-art'>{info.icon}</span>

        <h1>{Math.round(current.temperature_2m)}°</h1>

        <div className='weather-condition'>
          <h3>{info.condition}</h3>
          <p>Feels like {Math.round(current.apparent_temperature)}°</p>
        </div>
      </div>

      <div className='temperature-range'>
        <span>↑ High: {Math.round(today.temperature_2m_max[0])}°</span>
        <span>↓ Low: {Math.round(today.temperature_2m_min[0])}°</span>
      </div>

      <p className='weather-description'>
        Current weather conditions in {weather.city}.
      </p>
    </section>
  );
}

export default CurrentWeather;
