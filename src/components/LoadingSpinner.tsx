import { Loader2 } from "lucide-react";

export default function LoadingSpinner() {
  return (
    <div className="w-full space-y-8 py-4 animate-fade-in">
      {/* Search status with loader spinner */}
      <div className="flex flex-col items-center justify-center py-6 text-center space-y-3">
        <div className="relative flex items-center justify-center">
          <div className="absolute h-12 w-12 rounded-full border-4 border-indigo-100 animate-pulse"></div>
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800">
            Fetching Weather Intelligence...
          </h3>
          <p className="text-xs text-slate-400 font-mono">
            Accessing Open-Meteo satellite arrays
          </p>
        </div>
      </div>

      {/* Skeletal Mock Grid */}
      <div className="space-y-6">
        {/* Main Current Weather Skeleton */}
        <div className="h-64 w-full rounded-3xl bg-slate-100 animate-pulse border border-slate-200/50 flex flex-col md:flex-row overflow-hidden">
          <div className="flex-1 p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-6 w-32 bg-slate-200 rounded-lg"></div>
              <div className="h-10 w-48 bg-slate-200 rounded-lg"></div>
            </div>
            <div className="h-16 w-36 bg-slate-200 rounded-lg my-4"></div>
            <div className="h-4 w-60 bg-slate-200 rounded-lg"></div>
          </div>
          <div className="w-full md:w-[320px] bg-slate-50/50 p-8 border-t md:border-t-0 md:border-l border-slate-200/40 grid grid-cols-2 gap-4">
            <div className="h-16 bg-slate-200 rounded-xl"></div>
            <div className="h-16 bg-slate-200 rounded-xl"></div>
            <div className="h-16 bg-slate-200 rounded-xl"></div>
            <div className="h-16 bg-slate-200 rounded-xl"></div>
          </div>
        </div>

        {/* 7-Day Forecast Skeleton */}
        <div className="space-y-3">
          <div className="h-4 w-28 bg-slate-200 rounded-lg animate-pulse"></div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="h-40 rounded-2xl border border-slate-200/50 bg-white p-4 animate-pulse flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="h-4 w-12 bg-slate-200 rounded"></div>
                  <div className="h-3 w-8 bg-slate-200 rounded"></div>
                </div>
                <div className="mx-auto h-12 w-12 bg-slate-200 rounded-xl"></div>
                <div className="flex justify-between gap-2">
                  <div className="h-3 w-6 bg-slate-200 rounded"></div>
                  <div className="h-3 w-6 bg-slate-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
