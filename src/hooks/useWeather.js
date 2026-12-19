import { useEffect, useState } from 'react';
import { searchCity, getWeather } from '../services/weatherApi';

export function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!city.trim()) return;

    const controller = new AbortController();

    async function fetchWeather() {
      try {
        setLoading(true);
        setError('');

        const location = await searchCity(city, controller.signal);

        const data = await getWeather(
          location.latitude,
          location.longitude,
          controller.signal,
        );

        setWeather({
          city: location.name,
          country: location.country,
          current: data.current,
          hourly: data.hourly,
          daily: data.daily,
          timezone: data.timezone,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => controller.abort();
  }, [city]);

  return { weather, loading, error };
}
