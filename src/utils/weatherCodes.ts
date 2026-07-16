export interface WeatherCodeDetail {
  description: string;
  iconName: string;
  bgGradient: string; // Tailwind gradient classes for visual mood matching
  textColor: string;
}

export const weatherCodeMap: Record<number, WeatherCodeDetail> = {
  0: {
    description: "Clear Sky",
    iconName: "Sun",
    bgGradient: "from-amber-400 to-orange-500",
    textColor: "text-amber-600",
  },
  1: {
    description: "Mainly Clear",
    iconName: "CloudSun",
    bgGradient: "from-amber-300 via-sky-300 to-sky-400",
    textColor: "text-amber-500",
  },
  2: {
    description: "Partly Cloudy",
    iconName: "CloudSun",
    bgGradient: "from-sky-300 via-slate-200 to-slate-400",
    textColor: "text-slate-600",
  },
  3: {
    description: "Overcast",
    iconName: "Cloud",
    bgGradient: "from-slate-400 to-slate-500",
    textColor: "text-slate-700",
  },
  45: {
    description: "Foggy",
    iconName: "CloudFog",
    bgGradient: "from-zinc-300 to-zinc-400",
    textColor: "text-zinc-600",
  },
  48: {
    description: "Depositing Rime Fog",
    iconName: "CloudFog",
    bgGradient: "from-zinc-400 to-slate-500",
    textColor: "text-zinc-700",
  },
  51: {
    description: "Light Drizzle",
    iconName: "CloudDrizzle",
    bgGradient: "from-sky-200 to-blue-300",
    textColor: "text-blue-500",
  },
  53: {
    description: "Moderate Drizzle",
    iconName: "CloudDrizzle",
    bgGradient: "from-sky-300 to-blue-400",
    textColor: "text-blue-600",
  },
  55: {
    description: "Dense Drizzle",
    iconName: "CloudDrizzle",
    bgGradient: "from-blue-300 to-blue-500",
    textColor: "text-blue-700",
  },
  56: {
    description: "Light Freezing Drizzle",
    iconName: "CloudSnow",
    bgGradient: "from-blue-100 to-indigo-200",
    textColor: "text-indigo-500",
  },
  57: {
    description: "Dense Freezing Drizzle",
    iconName: "CloudSnow",
    bgGradient: "from-blue-200 to-indigo-300",
    textColor: "text-indigo-600",
  },
  61: {
    description: "Slight Rain",
    iconName: "CloudRain",
    bgGradient: "from-sky-300 via-blue-300 to-blue-500",
    textColor: "text-blue-600",
  },
  63: {
    description: "Moderate Rain",
    iconName: "CloudRain",
    bgGradient: "from-blue-300 via-blue-400 to-blue-600",
    textColor: "text-blue-700",
  },
  65: {
    description: "Heavy Rain",
    iconName: "CloudRain",
    bgGradient: "from-blue-400 via-blue-500 to-indigo-700",
    textColor: "text-indigo-800",
  },
  66: {
    description: "Light Freezing Rain",
    iconName: "CloudSnow",
    bgGradient: "from-blue-200 to-cyan-300",
    textColor: "text-cyan-600",
  },
  67: {
    description: "Heavy Freezing Rain",
    iconName: "CloudSnow",
    bgGradient: "from-blue-300 to-cyan-400",
    textColor: "text-cyan-700",
  },
  71: {
    description: "Slight Snow Fall",
    iconName: "CloudSnow",
    bgGradient: "from-blue-50 via-slate-100 to-sky-100",
    textColor: "text-sky-500",
  },
  73: {
    description: "Moderate Snow Fall",
    iconName: "CloudSnow",
    bgGradient: "from-blue-100 to-sky-200",
    textColor: "text-sky-600",
  },
  75: {
    description: "Heavy Snow Fall",
    iconName: "CloudSnow",
    bgGradient: "from-sky-100 to-indigo-100",
    textColor: "text-indigo-700",
  },
  77: {
    description: "Snow Grains",
    iconName: "CloudSnow",
    bgGradient: "from-sky-200 to-indigo-200",
    textColor: "text-indigo-600",
  },
  80: {
    description: "Slight Rain Showers",
    iconName: "CloudRain",
    bgGradient: "from-sky-300 to-sky-500",
    textColor: "text-sky-600",
  },
  81: {
    description: "Moderate Rain Showers",
    iconName: "CloudRain",
    bgGradient: "from-sky-400 to-blue-500",
    textColor: "text-blue-600",
  },
  82: {
    description: "Violent Rain Showers",
    iconName: "CloudRain",
    bgGradient: "from-blue-500 to-indigo-700",
    textColor: "text-indigo-800",
  },
  85: {
    description: "Slight Snow Showers",
    iconName: "CloudSnow",
    bgGradient: "from-slate-100 to-sky-200",
    textColor: "text-sky-600",
  },
  86: {
    description: "Heavy Snow Showers",
    iconName: "CloudSnow",
    bgGradient: "from-sky-200 to-indigo-300",
    textColor: "text-indigo-700",
  },
  95: {
    description: "Thunderstorm",
    iconName: "CloudLightning",
    bgGradient: "from-slate-700 via-purple-800 to-slate-900",
    textColor: "text-purple-400",
  },
  96: {
    description: "Thunderstorm with Slight Hail",
    iconName: "CloudLightning",
    bgGradient: "from-slate-800 via-violet-900 to-zinc-900",
    textColor: "text-violet-400",
  },
  99: {
    description: "Thunderstorm with Heavy Hail",
    iconName: "CloudLightning",
    bgGradient: "from-violet-900 to-neutral-900",
    textColor: "text-violet-300",
  },
};

export function getWeatherDetail(code: number): WeatherCodeDetail {
  return (
    weatherCodeMap[code] || {
      description: "Unknown Conditions",
      iconName: "Cloud",
      bgGradient: "from-slate-300 to-slate-400",
      textColor: "text-slate-600",
    }
  );
}
