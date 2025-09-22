import { useEffect, useState } from "react";
import Loading from "./components/Loading.jsx";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import WeatherDetails from "./components/WeatherDetails.jsx";
import {
  fetchWeatherByCoords,
  fetchWeatherData,
} from "./services/weatherAPI.js";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState("metric"); // 'metric' for Celsius, 'imperial' for Fahrenheit

  // Get weather for default city on mount
  useEffect(() => {
    // Start with Manila as default instead of auto-detecting location
    handleSearch("Manila");
  }, [unit]);

  const getUserLocationWeather = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await getWeatherByCoords(latitude, longitude);
        },
        () => {
          // If location access denied, default to Manila
          handleSearch("Manila");
        }
      );
    } else {
      // If geolocation not supported, default to Manila
      handleSearch("Manila");
    }
  };

  const getWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherByCoords(lat, lon, unit);
      setWeatherData(data);
    } catch (err) {
      setError(err.message || "Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (city) => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherData(city, unit);
      setWeatherData(data);
    } catch (err) {
      setError(err.message || "Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  const toggleUnit = () => {
    setUnit((prevUnit) => (prevUnit === "metric" ? "imperial" : "metric"));
  };

  return (
    <div className="min-h-screen bg-charcoal overflow-hidden">
      {/* Gradient overlay with flex centering */}
      <div className="min-h-screen gradient-subtle flex flex-col">
        <div className="flex-1 flex flex-col justify-center py-6">
          <div className="w-full px-4">
            {/* Header */}
            <header className="text-center mb-6 md:mb-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cloud mb-2">
                Weather App
              </h1>
              <p className="text-cloud/80 text-sm md:text-base">
                Get real-time weather information
              </p>
            </header>

            {/* Search Bar - Centered Container */}
            <div className="flex justify-center mb-6">
              <div className="w-full max-w-2xl px-4">
                <SearchBar onSearch={handleSearch} />
              </div>
            </div>

            {/* Location and Unit Controls - Centered */}
            <div className="flex justify-center mb-6">
              <div className="flex flex-col sm:flex-row gap-3 items-center">
                {/* Get Current Location Button */}
                <button
                  onClick={getUserLocationWeather}
                  className="px-5 py-2.5 bg-slate text-cloud rounded-full hover:bg-slate/80 transition-all flex items-center gap-2 text-sm font-medium"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Use My Location
                </button>

                {/* Unit Toggle */}
                <div className="bg-slate/50 rounded-full p-1 flex backdrop-blur-sm">
                  <button
                    onClick={() => setUnit("metric")}
                    className={`px-4 py-2 rounded-full transition-all text-sm font-medium ${
                      unit === "metric"
                        ? "bg-coral text-white"
                        : "text-cloud hover:text-white"
                    }`}
                  >
                    °C
                  </button>
                  <button
                    onClick={() => setUnit("imperial")}
                    className={`px-4 py-2 rounded-full transition-all text-sm font-medium ${
                      unit === "imperial"
                        ? "bg-coral text-white"
                        : "text-cloud hover:text-white"
                    }`}
                  >
                    °F
                  </button>
                </div>
              </div>
            </div>

            {/* Error Message - Centered */}
            {error && (
              <div className="flex justify-center mb-6">
                <div className="w-full max-w-2xl px-4">
                  <div className="glass-dark rounded-xl p-4 border-l-4 border-coral">
                    <p className="text-cloud text-center">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && <Loading />}

            {/* Weather Display - FULLY CENTERED */}
            {weatherData && !loading && (
              <div className="flex justify-center">
                <div className="w-full max-w-3xl px-4 space-y-6">
                  <WeatherCard weatherData={weatherData} unit={unit} />
                  <WeatherDetails weatherData={weatherData} unit={unit} />
                </div>
              </div>
            )}

            {/* Footer */}
            <footer className="text-center mt-8 md:mt-12 text-cloud/60">
              <p className="text-sm">Weather data powered by OpenWeatherMap</p>
              <p className="text-xs mt-1">Made with React & Tailwind CSS</p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
