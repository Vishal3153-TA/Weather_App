# Weather Intelligence Application

An elegant, highly responsive Weather Intelligence web application designed with **React**, **TypeScript**, and **Vite**, and styled using **Tailwind CSS**. 

This application connects to the public, high-precision **Open-Meteo APIs** client-side to search for any global municipality, map its coordinates, fetch current weather statistics, display high-resolution 7-day outlook forecasts, map temperatures with interactive trend charts, and supply dynamic, weather-based practical life recommendations.

---

## 🌟 Key Features

* **Real-time Geocoding Search**: Convert any location or city name into precise spatial coordinates (latitude and longitude) with administrative region and country flags.
* **Location Disambiguation**: Smart multi-match dropdown list when multiple global cities share a common name (e.g., Paris, France vs. Paris, Texas), letting users choose the exact location.
* **Atmospheric Summary**: Beautifully styled current weather status card reflecting custom atmosphere-synced linear gradients matching the current WMO weather code, with local timezone-adjusted timestamps.
* **Comprehensive Metrics**: Displays current temperature (with dual °C and °F readout), wind speed, wind direction with actual vector orientation icons, UV index warnings, and precipitation levels.
* **7-Day Outlook**: Arranged in a responsive grid mapping weekdays, weather descriptions, and highs/lows for the next week.
* **Temperature Trend Chart**: Fully responsive multi-line graph generated with **Recharts** representing temperature trajectories, complete with metric-imperial unit toggles and customizable hover tooltips.
* **Smart Weather Recommendations**: Dynamic, context-aware advice panels informing users of critical weather issues (e.g., carrying umbrellas for rain, hot weather hydration, wind caution, or wearing a cozy jacket during cold snaps).
* **Robust Error Mitigation**: Friendly error interfaces handling spelling mistakes, unknown city lookups, or API connection issues.
* **Zero Layover Shifting**: Pulse-based layout skeletal placeholders matching final card ratios, ensuring smooth loading transitions.

---

## 🛠️ Technologies & Frameworks

* **React (v19)**: Component state management and render loops.
* **TypeScript**: Strong compile-time type safety for data models and component props.
* **Vite**: Rapid, lightweight local development build tool.
* **Tailwind CSS (v4)**: Modern, responsive utility classes and theme structures.
* **Recharts**: Responsive vector-line trend chart rendering.
* **Lucide React**: Clean, lightweight visual icons.

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── Header.tsx             # Brand header banner and status monitors
│   ├── Footer.tsx             # Licensing, copyrights, and API links
│   ├── SearchBar.tsx          # Autocomplete input, quick-picks list, and dropdowns
│   ├── CurrentWeather.tsx     # Large weather summary card and compass metrics
│   ├── ForecastCards.tsx      # Responsive 7-day forecast cards
│   ├── TemperatureChart.tsx   # Recharts line graph and unit selector toggles
│   ├── RecommendationPanel.tsx# Bento-styled alert notifications
│   ├── LoadingSpinner.tsx     # Modern load animations and skeleton grids
│   └── ErrorMessage.tsx       # Fail-safe interfaces and trouble checklists
├── services/
│   └── weatherApi.ts          # Open-Meteo Geocoding & Forecast fetch wrappers
├── utils/
│   ├── weatherCodes.ts        # WMO code descriptions and ambient gradients
│   ├── recommendations.ts     # Meteorological logic for advising users
│   └── formatDate.ts          # Localized calendar strings and timezone clocks
├── App.tsx                    # Main container coordinating application states
├── main.tsx                   # DOM container anchor point
└── index.css                  # Custom Tailwind v4 stylesheet and fonts imports
```

---

## ⚙️ Local Development Setup

To run this application on your local machine:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (recommended version 18 or newer) along with npm.

### 2. Clone & Install Dependencies
Navigate to the root directory of the project in your terminal and run:
```bash
npm install
```

### 3. Run the Development Server
Launch the local development environment:
```bash
npm run dev
```
Vite will host the application locally, typically at `http://localhost:3000`. Open this address in your web browser.

---

## 💻 Build Commands

* **`npm run dev`**: Boots the local Vite server.
* **`npm run build`**: Compiles all TypeScript files and assets, building high-efficiency static files into the `dist/` folder.
* **`npm run lint`**: Validates code correctness with TypeScript compiler checks.
* **`npm run clean`**: Safely flushes the compiled static production assets.

---

## 🛰️ Public API Integration

This application relies entirely on public, developer-friendly Open-Meteo REST endpoints, with no private keys or authorization tokens required:

1. **Geocoding API**: `https://geocoding-api.open-meteo.com/v1/search?name={query}&count=5&language=en&format=json`
2. **Forecast API**: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,uv_index_max&hourly=temperature_2m&timezone=auto`

---

## ☁️ Cloudflare Pages Compatibility

The codebase is fully optimized for continuous delivery and direct deployment to **Cloudflare Pages**:

* **Build Command**: `npm run build`
* **Output Directory**: `dist`
* **Root Directory**: `.` (or project root)

Simply link your GitHub repository to the Cloudflare Pages dashboard, input the configuration details above, and let the automatic CI pipeline handle your live deployment!

---

## 🔧 Troubleshooting

* **Blank charts or rendering warnings**: Check that the `recharts` package and its standard dependencies are properly installed. Recharts is highly responsive; make sure the browser window is large enough to render full SVG lines.
* **Failed to fetch / CORS Errors**: Check your local network connectivity. Open-Meteo does not require headers or API keys, meaning any fetch failure is typically caused by client-side firewall configurations or complete lack of internet access.
