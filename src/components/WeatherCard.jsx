import { formatDate, formatTemp, getWeatherIcon } from "../utils/helpers";

const WeatherCard = ({ weatherData, unit }) => {
  return (
    <div className="glass-dark rounded-2xl p-6 md:p-8 shadow-2xl">
      {/* Location and Date */}
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-cloud mb-2">
          {weatherData.name}, {weatherData.sys.country}
        </h2>
        <p className="text-cloud/70 text-sm md:text-base">
          {formatDate(weatherData.dt)}
        </p>
      </div>

      {/* Main Weather Info */}
      <div className="text-center">
        <div className="weather-icon text-6xl md:text-7xl lg:text-8xl mb-4">
          {getWeatherIcon(weatherData.weather[0].icon)}
        </div>
        <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-cloud mb-3">
          {formatTemp(weatherData.main.temp, unit)}
        </div>
        <p className="text-lg md:text-xl text-blush capitalize mb-2">
          {weatherData.weather[0].description}
        </p>
        <p className="text-base text-cloud/60">
          Feels like {formatTemp(weatherData.main.feels_like, unit)}
        </p>

        {/* Min/Max Temperature */}
        <div className="flex justify-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-coral"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-cloud font-medium">
              {formatTemp(weatherData.main.temp_max, unit)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-blush"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-cloud font-medium">
              {formatTemp(weatherData.main.temp_min, unit)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
