import { CloudSun, RefreshCw } from "lucide-react";

interface HeaderProps {
  onReset: () => void;
  isSearching: boolean;
}

export default function Header({ onReset, isSearching }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand logo & title */}
        <button
          id="btn-header-logo"
          onClick={onReset}
          className="flex items-center gap-2.5 text-left transition-transform active:scale-95 cursor-pointer"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/20">
            <CloudSun className="h-5.5 w-5.5 animate-pulse" />
          </div>
          <div>
            <span className="block text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
              Weather Intelligence
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 font-mono">
              Precision Forecasts
            </span>
          </div>
        </button>

        {/* Action Button & Status Info */}
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 rounded-full border border-slate-100 bg-slate-50/50 px-3 py-1 text-xs font-medium text-slate-500 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>Client Engine Active</span>
          </div>
          
          <button
            id="btn-header-refresh"
            onClick={onReset}
            disabled={isSearching}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors disabled:opacity-50"
            title="Reset Search"
          >
            <RefreshCw className={`h-4 w-4 ${isSearching ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
