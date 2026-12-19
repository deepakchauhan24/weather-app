import { useState } from "react";
import "./App.css";
import { useWeather } from "./hooks/useWeather";
import Header from "./components/Header";
import ForecastPanel from "./components/ForecastPanel";
import CurrentWeather from "./components/CurrentWeather";
import WeatherMetrics from "./components/WeatherMetrics";
import SunMoonSummary from "./components/SunMoonSummary";

function App() {
  const [city, setCity] = useState("Dehradun");
  const { weather, loading, error } = useWeather(city);

  return (
    <div className="weather-app">
      <Header city={weather?.city || city} onSearch={setCity} />

      {loading && <p className="api-message">Loading weather data...</p>}

      {error && <p className="api-error">{error}</p>}

      {weather && !loading && (
        <main className="dashboard-layout">
          <div className="left-column">
            <CurrentWeather weather={weather} />
            <WeatherMetrics weather={weather} />
            <SunMoonSummary weather={weather} />
          </div>

          <div className="right-column">
            <ForecastPanel weather={weather} />
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
