const WeatherDetails = ({ weatherData, unit }) => {
  const details = [
    {
      label: "Humidity",
      value: `${weatherData.main.humidity}%`,
      icon: "💧",
      color: "bg-blush/20",
    },
    {
      label: "Wind Speed",
      value: `${weatherData.wind.speed} ${unit === "metric" ? "m/s" : "mph"}`,
      icon: "🌪️",
      color: "bg-slate/30",
    },
    {
      label: "Pressure",
      value: `${weatherData.main.pressure} hPa`,
      icon: "🔽",
      color: "bg-coral/20",
    },
    {
      label: "Visibility",
      value: `${(weatherData.visibility / 1000).toFixed(1)} km`,
      icon: "👁️",
      color: "bg-cloud/10",
    },
    {
      label: "Cloudiness",
      value: `${weatherData.clouds.all}%`,
      icon: "☁️",
      color: "bg-slate/20",
    },
    {
      label: "UV Index",
      value: weatherData.uvi || "N/A",
      icon: "☀️",
      color: "bg-coral/30",
    },
  ];

  return (
    <div className="glass-dark rounded-2xl p-6 md:p-8 shadow-2xl">
      <h3 className="text-xl md:text-2xl font-bold text-cloud mb-6 text-center">
        Weather Details
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {details.map((detail, index) => (
          <div
            key={index}
            className={`${detail.color} backdrop-blur-sm rounded-xl p-4 text-center transition-transform hover:scale-105 border border-cloud/10`}
          >
            <div className="text-2xl mb-2">{detail.icon}</div>
            <p className="text-cloud/70 text-xs md:text-sm mb-1">
              {detail.label}
            </p>
            <p className="text-cloud font-semibold text-base md:text-lg">
              {detail.value}
            </p>
          </div>
        ))}
      </div>

      {/* Sunrise and Sunset */}
      {weatherData.sys.sunrise && weatherData.sys.sunset && (
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-coral/20 to-blush/20 rounded-xl p-4 text-center backdrop-blur-sm border border-cloud/10">
            <div className="text-2xl mb-2">🌅</div>
            <p className="text-cloud/70 text-xs md:text-sm mb-1">Sunrise</p>
            <p className="text-cloud font-semibold text-base">
              {new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString(
                "en-US",
                {
                  hour: "2-digit",
                  minute: "2-digit",
                }
              )}
            </p>
          </div>
          <div className="bg-gradient-to-r from-slate/30 to-charcoal/30 rounded-xl p-4 text-center backdrop-blur-sm border border-cloud/10">
            <div className="text-2xl mb-2">🌆</div>
            <p className="text-cloud/70 text-xs md:text-sm mb-1">Sunset</p>
            <p className="text-cloud font-semibold text-base">
              {new Date(weatherData.sys.sunset * 1000).toLocaleTimeString(
                "en-US",
                {
                  hour: "2-digit",
                  minute: "2-digit",
                }
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherDetails;
