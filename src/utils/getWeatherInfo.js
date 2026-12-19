function getWeatherInfo(code) {
  if (code === 0) return { condition: "Clear Sky", icon: "☀️" };
  if (code === 1) return { condition: "Mainly Clear", icon: "🌤️" };
  if (code === 2) return { condition: "Partly Cloudy", icon: "⛅" };
  if (code === 3) return { condition: "Overcast", icon: "☁️" };

  if ([45, 48].includes(code)) return { condition: "Foggy", icon: "🌫️" };

  if ([51, 53, 55, 56, 57].includes(code))
    return { condition: "Drizzle", icon: "🌦️" };

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { condition: "Rainy", icon: "🌧️" };

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { condition: "Snowy", icon: "❄️" };

  if ([95, 96, 99].includes(code))
    return { condition: "Thunderstorm", icon: "⛈️" };

  return { condition: "Cloudy", icon: "☁️" };
}

export default getWeatherInfo;
