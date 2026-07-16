/**
 * Formats an ISO date string or Date object into a readable long date.
 * Example: "Wednesday, Jul 15, 2026"
 */
export function formatLongDate(dateInput: string | Date): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(date.getTime())) return "Invalid Date";
  
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Formats an ISO date string into a short date for forecast cards.
 * Example: "Jul 16"
 */
export function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

/**
 * Formats an ISO date string into a weekday name.
 * Example: "Thursday"
 */
export function formatDayOfWeek(dateStr: string, abbreviate = false): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  
  return date.toLocaleDateString("en-US", {
    weekday: abbreviate ? "short" : "long",
  });
}

/**
 * Formats an ISO timestamp or date-time string into a local time string.
 * Example: "11:49 PM"
 */
export function formatTime(dateTimeStr: string): string {
  const date = new Date(dateTimeStr);
  if (isNaN(date.getTime())) return dateTimeStr;
  
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
