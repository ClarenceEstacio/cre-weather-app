// Format temperature with unit
export const formatTemp = (temp, unit = "metric") => {
  return `${Math.round(temp)}°${unit === "metric" ? "C" : "F"}`;
};

// Format date and time
export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return date.toLocaleDateString("en-US", options);
};

// Get weather icon based on icon code
export const getWeatherIcon = (iconCode) => {
  const iconMap = {
    // Day icons
    "01d": "☀️", // clear sky
    "02d": "⛅", // few clouds
    "03d": "☁️", // scattered clouds
    "04d": "☁️", // broken clouds
    "09d": "🌧️", // shower rain
    "10d": "🌦️", // rain
    "11d": "⛈️", // thunderstorm
    "13d": "❄️", // snow
    "50d": "🌫️", // mist

    // Night icons
    "01n": "🌙", // clear sky
    "02n": "☁️", // few clouds
    "03n": "☁️", // scattered clouds
    "04n": "☁️", // broken clouds
    "09n": "🌧️", // shower rain
    "10n": "🌧️", // rain
    "11n": "⛈️", // thunderstorm
    "13n": "❄️", // snow
    "50n": "🌫️", // mist
  };

  return iconMap[iconCode] || "🌡️";
};

// Get background gradient based on weather condition
export const getWeatherGradient = (weatherMain) => {
  const gradients = {
    Clear: "from-blue-400 to-blue-600",
    Clouds: "from-gray-400 to-gray-600",
    Rain: "from-gray-500 to-blue-600",
    Drizzle: "from-gray-400 to-blue-500",
    Thunderstorm: "from-gray-700 to-gray-900",
    Snow: "from-blue-100 to-gray-300",
    Mist: "from-gray-300 to-gray-500",
    Smoke: "from-gray-400 to-gray-600",
    Haze: "from-yellow-200 to-orange-300",
    Dust: "from-yellow-400 to-orange-500",
    Fog: "from-gray-300 to-gray-500",
    Sand: "from-yellow-500 to-orange-600",
    Ash: "from-gray-600 to-gray-800",
    Squall: "from-gray-600 to-blue-700",
    Tornado: "from-gray-800 to-gray-900",
  };

  return gradients[weatherMain] || "from-blue-400 to-blue-600";
};

// Convert wind degrees to direction
export const getWindDirection = (degrees) => {
  const directions = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

// Get UV Index level
export const getUVIndexLevel = (uvi) => {
  if (uvi <= 2) return { level: "Low", color: "text-green-500" };
  if (uvi <= 5) return { level: "Moderate", color: "text-yellow-500" };
  if (uvi <= 7) return { level: "High", color: "text-orange-500" };
  if (uvi <= 10) return { level: "Very High", color: "text-red-500" };
  return { level: "Extreme", color: "text-purple-500" };
};

// Format visibility
export const formatVisibility = (visibility) => {
  if (visibility >= 1000) {
    return `${(visibility / 1000).toFixed(1)} km`;
  }
  return `${visibility} m`;
};

// Get weather alert color
export const getAlertColor = (weatherMain) => {
  const alertColors = {
    Thunderstorm: "border-purple-500 bg-purple-500/20",
    Tornado: "border-red-600 bg-red-600/20",
    Squall: "border-orange-500 bg-orange-500/20",
    Ash: "border-gray-600 bg-gray-600/20",
    Sand: "border-yellow-600 bg-yellow-600/20",
  };

  return alertColors[weatherMain] || "";
};
