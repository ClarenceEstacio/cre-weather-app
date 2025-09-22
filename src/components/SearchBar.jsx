import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [searchInput, setSearchInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
      setSearchInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
      <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Enter city name (e.g., Manila, Tokyo, New York)..."
        className="flex-1 px-5 py-3 rounded-full bg-cloud/90 text-charcoal placeholder-slate/60 focus:outline-none focus:ring-2 focus:ring-coral focus:bg-cloud transition-all text-sm"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-coral text-white rounded-full hover:bg-coral/90 transition-all font-medium flex items-center justify-center gap-2 smooth-transition shadow-lg hover:shadow-xl text-sm"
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
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        Search
      </button>
    </form>
  );
};

export default SearchBar;
