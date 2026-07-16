import * as Icons from "lucide-react";
import { CSSProperties } from "react";
import { WeatherData } from "../services/weatherApi";
import { getWeatherDetail } from "../utils/weatherCodes";
import { formatLongDate, formatTime } from "../utils/formatDate";

interface CurrentWeatherProps {
  weatherData: WeatherData;
}

// Helper to dynamically render Lucide icons by name
export function WeatherIcon({
  name,
  className,
  style,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
}) {
  const IconComponent = (Icons as any)[name] || Icons.Cloud;
  return <IconComponent className={className} style={style} />;
}

// Convert wind direction degrees to human cardinal points
function getWindDirectionText(deg: number): string {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
}

export default function CurrentWeather({ weatherData }: CurrentWeatherProps) {
  const { city, current, daily } = weatherData;
  const weatherDetail = getWeatherDetail(current.weatherCode);
  
  const formattedDate = formatLongDate(current.time);
  const formattedTime = formatTime(current.time);
  
  // Format coordinates cleanly
  const latText = city.latitude > 0 ? `${city.latitude.toFixed(2)}°N` : `${Math.abs(city.latitude).toFixed(2)}°S`;
  const lonText = city.longitude > 0 ? `${city.longitude.toFixed(2)}°E` : `${Math.abs(city.longitude).toFixed(2)}°W`;

  // Determine temperatures
  const tempC = Math.round(current.temperature);
  const tempF = Math.round((current.temperature * 9) / 5 + 32);

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between space-y-6">
      {/* Card Header Row */}
      <div className="flex justify-between items-start gap-4">
        <div className="space-y-1">
          <h2 className="text-slate-400 font-bold uppercase tracking-wider text-[10px] font-mono">
            Current Weather
          </h2>
          <p className="text-2xl font-black tracking-tight text-slate-900 leading-none">
            {city.name}
          </p>
          <p className="text-xs font-semibold text-slate-500">
            {city.admin1 ? `${city.admin1}, ` : ""}{city.country}
          </p>
          <p className="text-[11px] font-semibold text-slate-400 font-mono">
            {formattedDate} &bull; {formattedTime}
          </p>
        </div>

        {/* Dynamic Condition Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-bold border shrink-0 bg-indigo-50/50 text-indigo-600 border-indigo-100 flex items-center gap-1`}>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
          </span>
          {weatherDetail.description}
        </div>
      </div>
      
      {/* Primary temperature block */}
      <div className="flex items-center justify-between py-2">
        <div className="flex items-baseline gap-2">
          <span className="text-7xl font-black tracking-tighter text-slate-900 leading-none">
            {tempC}&deg;
          </span>
          <span className="text-2xl font-bold text-slate-400 font-mono">
            / {tempF}&deg;F
          </span>
        </div>
        
        {/* Dynamic weather icon */}
        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr ${weatherDetail.bgGradient} text-white shadow-md shadow-indigo-500/10`}>
          <WeatherIcon name={weatherDetail.iconName} className="h-9 w-9 animate-bounce" style={{ animationDuration: '6s' }} />
        </div>
      </div>

      {/* Atmospheric Metrics Grid (Bento columns) */}
      <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
        {/* Wind Speed */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <Icons.Wind className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wider">Wind Speed</p>
            <p className="text-sm font-black text-slate-800">{current.windSpeed} km/h</p>
          </div>
        </div>

        {/* Direction */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
            <Icons.Compass className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wider">Direction</p>
            <p className="text-sm font-black text-slate-800">
              {getWindDirectionText(current.windDirection)} ({current.windDirection}&deg;)
            </p>
          </div>
        </div>

        {/* UV Index */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
            <Icons.Sun className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wider">UV Index</p>
            <p className="text-sm font-black text-slate-800">
              {daily.uvIndexMax ? daily.uvIndexMax[0] : "N/A"}
            </p>
          </div>
        </div>

        {/* Precipitation */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600 shrink-0">
            <Icons.Droplets className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wider">Precipitation</p>
            <p className="text-sm font-black text-slate-800">{daily.precipitationSum[0]} mm</p>
          </div>
        </div>
      </div>

      {/* Geospatial coordinate metadata bar */}
      <div className="border-t border-slate-100/60 pt-4 flex items-center justify-between text-[10px] text-slate-400 font-bold font-mono">
        <span className="flex items-center gap-1">
          <Icons.Globe className="h-3.5 w-3.5 text-slate-300" />
          {latText}, {lonText}
        </span>
        <span className="text-slate-300">|</span>
        <span>TZ: {city.timezone}</span>
      </div>
    </div>
  );
}
