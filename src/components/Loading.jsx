const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 md:py-20">
      <div className="loading-spinner mb-4"></div>
      <p className="text-cloud text-base md:text-lg">Loading weather data...</p>
    </div>
  );
};

export default Loading;
