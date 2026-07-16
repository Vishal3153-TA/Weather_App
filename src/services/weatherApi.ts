export interface CitySearchResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string; // State or region
  country_code?: string;
  timezone: string;
}

export interface CurrentWeather {
  temperature: number;
  windSpeed: number;
  windDirection: number;
  weatherCode: number;
  isDay: boolean;
  time: string;
}

export interface DailyForecast {
  time: string[];
  weatherCode: number[];
  temperature2mMax: number[];
  temperature2mMin: number[];
  precipitationSum: number[];
  windSpeed10mMax: number[];
  uvIndexMax?: number[];
}

export interface HourlyForecast {
  time: string[];
  temperature2m: number[];
}

export interface WeatherData {
  city: CitySearchResult;
  current: CurrentWeather;
  daily: DailyForecast;
  hourly: HourlyForecast;
}

/**
 * Searches for a city by name using the Open-Meteo Geocoding API.
 */
export async function searchCity(cityName: string): Promise<CitySearchResult[]> {
  const sanitizedCity = encodeURIComponent(cityName.trim());
  if (!sanitizedCity) {
    throw new Error("City name cannot be empty");
  }

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${sanitizedCity}&count=5&language=en&format=json`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding server responded with code ${response.status}`);
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      return [];
    }

    return data.results.map((item: any) => ({
      id: item.id,
      name: item.name,
      latitude: item.latitude,
      longitude: item.longitude,
      country: item.country || "Unknown Country",
      admin1: item.admin1,
      country_code: item.country_code,
      timezone: item.timezone || "UTC",
    }));
  } catch (error: any) {
    console.error("Geocoding API Error:", error);
    throw new Error(error.message || "Failed to search for city. Check your connection.");
  }
}

/**
 * Fetches current weather, 7-day forecast, and hourly data using latitude and longitude coordinates.
 */
export async function fetchWeatherData(city: CitySearchResult): Promise<WeatherData> {
  const { latitude, longitude } = city;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,uv_index_max&hourly=temperature_2m&timezone=auto`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Weather forecast server responded with code ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.current_weather || !data.daily) {
      throw new Error("Missing forecast data from the server.");
    }

    const current: CurrentWeather = {
      temperature: data.current_weather.temperature,
      windSpeed: data.current_weather.windspeed,
      windDirection: data.current_weather.winddirection,
      weatherCode: data.current_weather.weathercode,
      isDay: data.current_weather.is_day !== 0,
      time: data.current_weather.time,
    };

    const daily: DailyForecast = {
      time: data.daily.time,
      weatherCode: data.daily.weather_code,
      temperature2mMax: data.daily.temperature_2m_max,
      temperature2mMin: data.daily.temperature_2m_min,
      precipitationSum: data.daily.precipitation_sum,
      windSpeed10mMax: data.daily.wind_speed_10m_max,
      uvIndexMax: data.daily.uv_index_max,
    };

    // Filter hourly data to only include the next 24 hours for neat charts
    const currentTimeIndex = data.hourly.time.findIndex((t: string) => new Date(t) >= new Date(current.time));
    const startIndex = currentTimeIndex !== -1 ? currentTimeIndex : 0;
    
    // We can extract 24 data points starting from current time
    const hourly: HourlyForecast = {
      time: data.hourly.time.slice(startIndex, startIndex + 24),
      temperature2m: data.hourly.temperature_2m.slice(startIndex, startIndex + 24),
    };

    return {
      city,
      current,
      daily,
      hourly,
    };
  } catch (error: any) {
    console.error("Forecast API Error:", error);
    throw new Error(error.message || "Failed to retrieve weather data.");
  }
}
