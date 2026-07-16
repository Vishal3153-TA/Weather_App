import { Compass, ShieldAlert } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="w-full border-t border-slate-200 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-slate-500">
            <Compass className="h-5 w-5 text-indigo-500" />
            <span className="text-sm font-medium">
              Weather Intelligence &copy; {year}
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldAlert className="h-3.5 w-3.5" />
              Powered by Open-Meteo Public API
            </span>
            <span>No Cookies or Keys required</span>
            <span>Cloudflare Pages Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
