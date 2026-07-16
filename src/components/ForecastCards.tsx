import { formatDayOfWeek, formatShortDate } from "../utils/formatDate";
import { getWeatherDetail } from "../utils/weatherCodes";
import { WeatherIcon } from "./CurrentWeather";
import { CalendarDays, ArrowUp, ArrowDown } from "lucide-react";

interface ForecastCardsProps {
  forecast: {
    time: string[];
    weatherCode: number[];
    temperature2mMax: number[];
    temperature2mMin: number[];
  };
}

export default function ForecastCards({ forecast }: ForecastCardsProps) {
  const days = forecast.time;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between space-y-6">
      {/* Section Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-slate-400 font-bold uppercase tracking-wider text-[10px] font-mono">
            7-Day Forecast
          </h2>
          <p className="text-lg font-black tracking-tight text-slate-800 leading-none mt-1">
            Weekly Outlook
          </p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
          <CalendarDays className="h-4.5 w-4.5" />
        </div>
      </div>

      {/* Grid Layout of Bento cells */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 items-stretch">
        {days.map((dateStr, index) => {
          const weatherCode = forecast.weatherCode[index];
          const weatherDetail = getWeatherDetail(weatherCode);
          const maxTemp = Math.round(forecast.temperature2mMax[index]);
          const minTemp = Math.round(forecast.temperature2mMin[index]);
          
          const maxTempF = Math.round((forecast.temperature2mMax[index] * 9) / 5 + 32);
          const minTempF = Math.round((forecast.temperature2mMin[index] * 9) / 5 + 32);

          const isToday = index === 0;

          return (
            <div
              key={dateStr}
              className={`group relative flex flex-col justify-between rounded-2xl p-3.5 transition-all duration-300 ${
                isToday
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/15 border border-indigo-700"
                  : "bg-slate-50/50 border border-slate-100 hover:border-slate-200 hover:bg-slate-50/90"
              }`}
            >
              {/* Today Badge */}
              {isToday && (
                <span className="absolute top-2 right-2 rounded-full bg-indigo-700/80 px-2 py-0.5 text-[8px] font-bold text-white uppercase tracking-wider font-mono">
                  Today
                </span>
              )}

              {/* Day Header */}
              <div className="space-y-0.5">
                <p className={`font-black text-xs tracking-tight ${isToday ? "text-white" : "text-slate-800"}`}>
                  {formatDayOfWeek(dateStr, true)}
                </p>
                <p className={`text-[9px] font-bold font-mono ${isToday ? "text-indigo-200" : "text-slate-400"}`}>
                  {formatShortDate(dateStr)}
                </p>
              </div>

              {/* Weather Icon & Description */}
              <div className="my-4 flex flex-col items-center justify-center text-center space-y-2">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${weatherDetail.bgGradient} text-white shadow-xs transition-transform duration-300 group-hover:scale-105`}>
                  <WeatherIcon name={weatherDetail.iconName} className="h-5 w-5" />
                </div>
                <p className={`text-[10px] font-bold leading-tight line-clamp-2 min-h-[1.8rem] flex items-center justify-center px-1 ${
                  isToday ? "text-white" : "text-slate-600"
                }`}>
                  {weatherDetail.description}
                </p>
              </div>

              {/* Temperature Range */}
              <div className={`border-t pt-2.5 flex items-center justify-between text-[11px] font-mono font-bold ${
                isToday ? "border-indigo-500/50" : "border-slate-100"
              }`}>
                {/* Max Temp */}
                <div className="flex items-center gap-0.5" title={`Max Temp: ${maxTempF}°F`}>
                  <ArrowUp className={`h-3 w-3 shrink-0 ${isToday ? "text-indigo-200" : "text-rose-500"}`} />
                  <span className={isToday ? "text-white" : "text-slate-800"}>{maxTemp}&deg;</span>
                </div>
                
                {/* Min Temp */}
                <div className="flex items-center gap-0.5" title={`Min Temp: ${minTempF}°F`}>
                  <ArrowDown className={`h-3 w-3 shrink-0 ${isToday ? "text-indigo-200" : "text-sky-500"}`} />
                  <span className={isToday ? "text-indigo-100" : "text-slate-500"}>{minTemp}&deg;</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
