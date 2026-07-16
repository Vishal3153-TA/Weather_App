export interface Recommendation {
  id: string;
  type: "umbrella" | "hydration" | "jacket" | "wind" | "snow" | "thunderstorm" | "pleasant" | "clothing";
  heading: string;
  text: string;
  severity: "info" | "success" | "warning" | "danger";
}

/**
 * Generates a set of weather recommendations based on current and forecasted conditions.
 */
export function generateRecommendations(
  current: {
    temp: number;
    windSpeed: number;
    weatherCode: number;
  },
  forecast: {
    maxTemp: number[];
    minTemp: number[];
    weatherCode: number[];
    windSpeedMax?: number[];
  }
): Recommendation[] {
  const recommendations: Recommendation[] = [];

  const maxTempOf7Days = Math.max(...forecast.maxTemp);
  const minTempOf7Days = Math.min(...forecast.minTemp);

  // Check if any thunderstorm is forecasted or currently active
  const hasThunderstorm =
    [95, 96, 99].includes(current.weatherCode) ||
    forecast.weatherCode.some((code) => [95, 96, 99].includes(code));

  // Check if any rain/drizzle is forecasted or active
  const rainCodes = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82];
  const hasRain =
    rainCodes.includes(current.weatherCode) ||
    forecast.weatherCode.some((code) => rainCodes.includes(code));

  // Check if snow is active or forecasted
  const snowCodes = [71, 73, 75, 77, 85, 86];
  const hasSnow =
    snowCodes.includes(current.weatherCode) ||
    forecast.weatherCode.some((code) => snowCodes.includes(code));

  // Check wind speeds
  const maxWindSpeedOf7Days = forecast.windSpeedMax
    ? Math.max(...forecast.windSpeedMax)
    : current.windSpeed;
  const isWindy = current.windSpeed > 24 || maxWindSpeedOf7Days > 30;

  // 1. Thunderstorm Alert
  if (hasThunderstorm) {
    recommendations.push({
      id: "rec_thunder",
      type: "thunderstorm",
      heading: "Thunderstorm Warning",
      text: "Stay indoors and avoid high-ground open spaces. Keep electronics unplugged if lighting becomes intense.",
      severity: "danger",
    });
  }

  // 2. Umbrella Recommendation
  if (hasRain) {
    recommendations.push({
      id: "rec_umbrella",
      type: "umbrella",
      heading: "Carry an Umbrella",
      text: "Precipitation is expected over the next few days. Keep an umbrella or waterproof jacket handy.",
      severity: "warning",
    });
  }

  // 3. Snow alert
  if (hasSnow) {
    recommendations.push({
      id: "rec_snow",
      type: "snow",
      heading: "Icy and Snowy Conditions",
      text: "Heavy snow or freezing temperatures can cause slippery walkways and travel delays. Wear insulated footwear.",
      severity: "danger",
    });
  }

  // 4. Hydration for hot days
  if (maxTempOf7Days >= 30) {
    recommendations.push({
      id: "rec_hydration",
      type: "hydration",
      heading: "Stay Well-Hydrated",
      text: "Peak temperatures will exceed 30°C (86°F). Ensure you drink plenty of fluids and limit direct sun exposure.",
      severity: "warning",
    });
  }

  // 5. Lightweight clothing
  if (maxTempOf7Days >= 25) {
    recommendations.push({
      id: "rec_clothing",
      type: "clothing",
      heading: "Lightweight Clothing Recommended",
      text: "Warm temperatures are expected. Wear light, breathable fabrics like cotton or linen.",
      severity: "success",
    });
  }

  // 6. Jacket for cold days
  if (minTempOf7Days <= 12) {
    recommendations.push({
      id: "rec_jacket",
      type: "jacket",
      heading: "Wear Layered Clothing",
      text: `Temperatures will drop down to ${minTempOf7Days}°C (${Math.round(
        (minTempOf7Days * 9) / 5 + 32
      )}°F). A cozy jacket or coat is recommended, especially during the early mornings and nights.`,
      severity: "info",
    });
  }

  // 7. Windy Warning
  if (isWindy) {
    recommendations.push({
      id: "rec_wind",
      type: "wind",
      heading: "High Wind Precaution",
      text: "Strong gusts are predicted. Secure loose outdoor items and exercise caution when walking or driving.",
      severity: "warning",
    });
  }

  // 8. Pleasant conditions fallback
  if (
    !hasRain &&
    !hasSnow &&
    !hasThunderstorm &&
    maxTempOf7Days < 25 &&
    minTempOf7Days > 15 &&
    !isWindy
  ) {
    recommendations.push({
      id: "rec_pleasant",
      type: "pleasant",
      heading: "Perfect Outdoor Weather",
      text: "Clear, calm skies and pleasant temperatures are forecasted. It's an excellent opportunity for outdoor activities or a stroll!",
      severity: "success",
    });
  }

  return recommendations;
}
