import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastCards from "./components/ForecastCards";
import TemperatureChart from "./components/TemperatureChart";
import RecommendationPanel from "./components/RecommendationPanel";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";

import {
  searchCity,
  fetchWeatherData,
  CitySearchResult,
  WeatherData,
} from "./services/weatherApi";
import { generateRecommendations, Recommendation } from "./utils/recommendations";
import { Info, HelpCircle } from "lucide-react";

const TOKYO_CITY: CitySearchResult = {
  id: 1850147,
  name: "Tokyo",
  latitude: 35.6762,
  longitude: 139.6503,
  country: "Japan",
  admin1: "Tokyo",
  timezone: "Asia/Tokyo",
};

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [searchResults, setSearchResults] = useState<CitySearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Core weather fetcher function
  const loadWeatherForCity = useCallback(async (city: CitySearchResult) => {
    setIsSearching(true);
    setError(null);
    setSearchResults([]);

    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
    } catch (err: any) {
      console.error("Error loading weather data:", err);
      setError(err.message || "An unexpected error occurred while fetching weather details.");
    } finally {
      setIsSearching(false);
    }
  }, []);

  // Multi-city lookup helper
  const handleSearchCities = async (query: string) => {
    if (!query.trim()) {
      setError("Please type a city name to search.");
      return;
    }

    setIsSearching(true);
    setError(null);
    setSearchResults([]);

    try {
      const cities = await searchCity(query);
      if (cities.length === 0) {
        setError(`No cities matching "${query}" were found. Try another spelling or spelling plus country code.`);
      } else if (cities.length === 1) {
        // Only one city found, load weather directly
        await loadWeatherForCity(cities[0]);
      } else {
        // Multiple matches, show disambiguation dropdown
        setSearchResults(cities);
      }
    } catch (err: any) {
      console.error("Error searching cities:", err);
      setError(err.message || "Connection to city database failed. Check your network adapter.");
    } finally {
      setIsSearching(false);
    }
  };

  // On mount, load default city (Tokyo)
  useEffect(() => {
    loadWeatherForCity(TOKYO_CITY);
  }, [loadWeatherForCity]);

  // Generate recommendations based on active weather state
  const recommendations: Recommendation[] = weatherData
    ? generateRecommendations(
        {
          temp: weatherData.current.temperature,
          windSpeed: weatherData.current.windSpeed,
          weatherCode: weatherData.current.weatherCode,
        },
        {
          maxTemp: weatherData.daily.temperature2mMax,
          minTemp: weatherData.daily.temperature2mMin,
          weatherCode: weatherData.daily.weatherCode,
          windSpeedMax: weatherData.daily.windSpeed10mMax,
        }
      )
    : [];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans select-none antialiased">
      {/* App Header */}
      <Header
        onReset={() => loadWeatherForCity(TOKYO_CITY)}
        isSearching={isSearching}
      />

      {/* Main Body */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        
        {/* Search Header Hero Intro */}
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-2">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Atmospheric Intelligence
          </h2>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
            Bento Weather Control Center
          </p>
        </div>

        {/* Unified Search Control panel */}
        <div className="max-w-3xl mx-auto">
          <SearchBar
            onSelectCity={loadWeatherForCity}
            isSearching={isSearching}
            searchResults={searchResults}
            onSearchCities={handleSearchCities}
            onClearSearchResults={() => setSearchResults([])}
            errorMessage={error}
          />
        </div>

        {/* Error Notification */}
        {error && (
          <div className="max-w-4xl mx-auto">
            <ErrorMessage
              message={error}
              onClear={() => {
                setError(null);
                loadWeatherForCity(TOKYO_CITY);
              }}
            />
          </div>
        )}

        {/* Loading Spinner & Skeletal grids */}
        {isSearching && (
          <div className="max-w-6xl mx-auto">
            <LoadingSpinner />
          </div>
        )}

        {/* Weather Dashboards in Bento Grid structure */}
        {!isSearching && weatherData && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-fade-in">
            {/* Left Section: Current & Recommendations */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <CurrentWeather weatherData={weatherData} />
              <RecommendationPanel recommendations={recommendations} />
            </div>

            {/* Right Section: Forecast Cards & Trend Chart */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <TemperatureChart forecast={weatherData.daily} />
              <ForecastCards forecast={weatherData.daily} />
            </div>
          </div>
        )}

        {/* Informative footer tip details */}
        <div className="max-w-4xl mx-auto flex items-start gap-3.5 rounded-3xl border border-slate-200 bg-white p-6 text-xs text-slate-500 shadow-sm">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
            <Info className="h-4.5 w-4.5" />
          </div>
          <div className="space-y-1">
            <p className="font-extrabold text-slate-900">Geospatial Projection Mechanism</p>
            <p className="font-semibold text-slate-500 leading-relaxed">
              When searching for a region, the Open-Meteo Geocoding engine determines spatial latitude/longitude coordinates and country tags. The Forecast engine then accesses real-time mathematical models (WMO, GFS, ECMWF) to supply timezone-synced calculations with zero cache latency.
            </p>
          </div>
        </div>

      </main>

      {/* App Footer */}
      <Footer />
    </div>
  );
}
