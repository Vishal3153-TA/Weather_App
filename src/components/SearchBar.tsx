import React, { useState } from "react";
import { Search, MapPin, Loader2, Sparkles } from "lucide-react";
import { CitySearchResult } from "../services/weatherApi";

interface SearchBarProps {
  onSelectCity: (city: CitySearchResult) => void;
  isSearching: boolean;
  searchResults: CitySearchResult[];
  onSearchCities: (query: string) => void;
  onClearSearchResults: () => void;
  errorMessage: string | null;
}

const POPULAR_CITIES = [
  { name: "New York", country: "US", lat: 40.7128, lon: -74.006, timezone: "America/New_York" },
  { name: "London", country: "GB", lat: 51.5074, lon: -0.1278, timezone: "Europe/London" },
  { name: "Tokyo", country: "JP", lat: 35.6762, lon: 139.6503, timezone: "Asia/Tokyo" },
  { name: "Paris", country: "FR", lat: 48.8566, lon: 2.3522, timezone: "Europe/Paris" },
  { name: "Sydney", country: "AU", lat: -33.8688, lon: 151.2093, timezone: "Australia/Sydney" },
];

export default function SearchBar({
  onSelectCity,
  isSearching,
  searchResults,
  onSearchCities,
  onClearSearchResults,
  errorMessage,
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearchCities(query);
    }
  };

  const handlePopularCityClick = (city: typeof POPULAR_CITIES[0]) => {
    setQuery(city.name);
    onSelectCity({
      id: Math.random(),
      name: city.name,
      latitude: city.lat,
      longitude: city.lon,
      country: city.country,
      timezone: city.timezone,
    });
  };

  return (
    <div className="w-full space-y-4">
      {/* Search Input Form */}
      <form onSubmit={handleSubmit} className="relative w-full">
        <div className="relative flex items-center">
          <div className="pointer-events-none absolute left-4 text-slate-400">
            {isSearching ? (
              <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
            ) : (
              <Search className="h-5 w-5" />
            )}
          </div>
          <input
            id="input-city-search"
            type="text"
            className="h-13 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-28 text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-100 font-medium text-base shadow-sm"
            placeholder="Search for any city (e.g., Paris, Mumbai, Berlin)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (searchResults.length > 0) onClearSearchResults();
            }}
          />
          <button
            id="btn-search-submit"
            type="submit"
            disabled={isSearching || !query.trim()}
            className="absolute right-2 h-9 rounded-xl bg-slate-950 px-5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-950 disabled:opacity-40 disabled:hover:bg-slate-950"
          >
            {isSearching ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Dynamic Disambiguation Dropdown */}
        {searchResults.length > 0 && (
          <div className="absolute top-14 left-0 z-50 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100 flex items-center justify-between">
              <span>Select exact location</span>
              <button
                type="button"
                onClick={onClearSearchResults}
                className="text-slate-400 hover:text-slate-600 font-mono text-[10px] uppercase font-bold"
              >
                Close
              </button>
            </div>
            <ul className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
              {searchResults.map((city) => (
                <li key={`${city.id}-${city.latitude}-${city.longitude}`}>
                  <button
                    id={`btn-select-city-${city.id}`}
                    type="button"
                    onClick={() => {
                      onSelectCity(city);
                      setQuery(`${city.name}, ${city.country}`);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-indigo-500" />
                    <div className="flex-1 min-w-0">
                      <span className="block font-semibold text-slate-900 text-sm truncate">
                        {city.name}
                      </span>
                      <span className="block text-xs text-slate-500 truncate">
                        {city.admin1 ? `${city.admin1}, ` : ""}
                        {city.country}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {city.latitude.toFixed(2)}&deg;N, {city.longitude.toFixed(2)}&deg;E
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </form>

      {/* Popular Fast Picks */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
          <Sparkles className="h-3 w-3 text-amber-500" /> Popular:
        </span>
        {POPULAR_CITIES.map((city) => (
          <button
            key={city.name}
            id={`btn-popular-${city.name.toLowerCase().replace(/\s+/g, "-")}`}
            type="button"
            onClick={() => handlePopularCityClick(city)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-all hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50/20 active:scale-95 cursor-pointer shadow-xs"
          >
            {city.name}
          </button>
        ))}
      </div>
    </div>
  );
}
