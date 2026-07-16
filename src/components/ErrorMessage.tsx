import { AlertCircle, RefreshCw, XCircle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onClear: () => void;
}

export default function ErrorMessage({ message, onClear }: ErrorMessageProps) {
  // Determine if error is a known geocoding "Not found" or API failure
  const isNotFound = message.toLowerCase().includes("not found") || message.toLowerCase().includes("no matches");

  return (
    <div className="w-full rounded-2xl border border-rose-100 bg-rose-50/50 p-6 shadow-sm flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
      <div className="flex gap-4 items-start">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-500 text-white shadow-md shadow-rose-500/20">
          <AlertCircle className="h-6 w-6 animate-pulse" />
        </div>
        <div className="space-y-1">
          <h3 className="font-extrabold text-rose-900 text-base tracking-tight">
            {isNotFound ? "Location Search Failed" : "Data Retrieval Interrupted"}
          </h3>
          <p className="text-xs font-semibold text-rose-700 leading-relaxed max-w-xl">
            {message}
          </p>
          
          {/* Actionable trouble-shooting items based on type */}
          <ul className="text-[11px] text-rose-600/90 font-medium space-y-1 mt-2.5 list-disc list-inside">
            {isNotFound ? (
              <>
                <li>Double check the spelling of your city name.</li>
                <li>Try adding a comma and a country name (e.g., &quot;London, CA&quot;).</li>
                <li>Avoid special symbols or coordinate points in the search bar.</li>
              </>
            ) : (
              <>
                <li>Check your internet connectivity or firewall rules.</li>
                <li>Verify your network adapter isn&apos;t blocks fetch() requests.</li>
                <li>Open-Meteo satellite arrays might be experiencing heavy congestion. Try again.</li>
              </>
            )}
          </ul>
        </div>
      </div>

      <button
        id="btn-error-reset"
        onClick={onClear}
        className="flex items-center gap-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-extrabold text-xs px-4 py-2.5 transition-colors cursor-pointer self-stretch md:self-auto justify-center"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        <span>Try Another Query</span>
      </button>
    </div>
  );
}
