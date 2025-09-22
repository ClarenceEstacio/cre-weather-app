import axios from "axios";

// Your OpenWeatherMap API key
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// For demo purposes - returns mock data if API key is not set
const getMockWeatherData = (city) => ({
  coord: { lon: 120.9822, lat: 14.6042 },
  weather: [
    {
      id: 802,
      main: "Clouds",
      description: "scattered clouds",
      icon: "03d",
    },
  ],
  base: "stations",
  main: {
    temp: 28.5,
    feels_like: 33.2,
    temp_min: 27.0,
    temp_max: 30.0,
    pressure: 1012,
    humidity: 78,
  },
  visibility: 10000,
  wind: {
    speed: 3.5,
    deg: 120,
  },
  clouds: {
    all: 40,
  },
  dt: Date.now() / 1000,
  sys: {
    type: 1,
    id: 8160,
    country: "PH",
    sunrise: 1609898400,
    sunset: 1609940400,
  },
  timezone: 28800,
  id: 1701668,
  name: city || "Manila",
  cod: 200,
});

export const fetchWeatherData = async (city, unit = "metric") => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: unit,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      console.warn(
        "API key not yet activated. Using mock data. Please wait 10-30 minutes for activation."
      );
      // Return mock data if API key not activated
      await new Promise((resolve) => setTimeout(resolve, 500));
      return getMockWeatherData(city);
    } else if (error.response?.status === 404) {
      throw new Error(
        "City not found. Please check the spelling and try again."
      );
    } else {
      throw new Error("Failed to fetch weather data. Please try again later.");
    }
  }
};

export const fetchWeatherByCoords = async (lat, lon, unit = "metric") => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat: lat,
        lon: lon,
        appid: API_KEY,
        units: unit,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      console.warn(
        "API key not yet activated. Using mock data. Please wait 10-30 minutes for activation."
      );
      // Return mock data if API key not activated
      await new Promise((resolve) => setTimeout(resolve, 500));
      return getMockWeatherData("Current Location");
    } else {
      throw new Error("Failed to fetch weather data for your location.");
    }
  }
};

// Fetch 5-day forecast (optional - for future enhancement)
export const fetchForecastData = async (city, unit = "metric") => {
  if (API_KEY === "YOUR_API_KEY_HERE") {
    console.warn("Please add your OpenWeatherMap API key to see forecast data");
    return null;
  }

  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: API_KEY,
        units: unit,
        cnt: 40, // 5 days of 3-hour forecast data
      },
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch forecast data.");
  }
};
