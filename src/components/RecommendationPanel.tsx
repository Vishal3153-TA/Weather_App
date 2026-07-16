import { Recommendation } from "../utils/recommendations";
import {
  Umbrella,
  Droplet,
  Flame,
  Wind,
  CloudSnow,
  CloudLightning,
  Sparkles,
  Shirt,
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from "lucide-react";

interface RecommendationPanelProps {
  recommendations: Recommendation[];
}

export default function RecommendationPanel({ recommendations }: RecommendationPanelProps) {
  // Map recommendation type to specific Lucide Icon with styled colors
  const getIcon = (type: Recommendation["type"]) => {
    switch (type) {
      case "umbrella":
        return <Umbrella className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />;
      case "hydration":
        return <Droplet className="h-5 w-5 text-orange-400 shrink-0 mt-0.5 animate-pulse" />;
      case "jacket":
        return <Flame className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />;
      case "wind":
        return <Wind className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />;
      case "snow":
        return <CloudSnow className="h-5 w-5 text-sky-300 shrink-0 mt-0.5" />;
      case "thunderstorm":
        return <CloudLightning className="h-5 w-5 text-yellow-400 shrink-0 mt-0.5" />;
      case "pleasant":
        return <Sparkles className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />;
      case "clothing":
        return <Shirt className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />;
      default:
        return <Info className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />;
    }
  };

  // Map severity level to styled colored pill badges
  const getSeverityBadge = (severity: Recommendation["severity"]) => {
    switch (severity) {
      case "danger":
        return "bg-rose-500/20 text-rose-300 border border-rose-500/30";
      case "warning":
        return "bg-amber-500/20 text-amber-300 border border-amber-500/30";
      case "success":
        return "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
      case "info":
      default:
        return "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30";
    }
  };

  return (
    <div className="w-full bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 flex flex-col justify-between space-y-6">
      {/* Header Info */}
      <div>
        <div className="flex justify-between items-start mb-6 gap-3">
          <div>
            <h2 className="text-slate-400 font-bold uppercase tracking-wider text-[10px] font-mono">
              Smart Advice
            </h2>
            <p className="text-lg font-black tracking-tight text-white leading-tight">
              Weather Intelligence
            </p>
          </div>
          <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-mono">
            AI Insights
          </span>
        </div>

        {recommendations.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6 text-center text-slate-400 text-xs font-semibold font-sans">
            No active weather warnings. Conditions are predicted to remain stable.
          </div>
        ) : (
          /* Staggered Recommendation List */
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className="flex gap-3 items-start border-b border-slate-800/60 pb-3 last:border-0 last:pb-0"
              >
                {getIcon(rec.type)}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-100 tracking-tight">
                      {rec.heading}
                    </span>
                    <span className={`inline-block rounded-full px-1.5 py-0.2 text-[8px] font-extrabold uppercase font-mono tracking-wider ${getSeverityBadge(rec.severity)}`}>
                      {rec.severity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                    {rec.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Subtle indicator bar */}
      <div className="border-t border-slate-800/80 pt-4 flex items-center justify-between text-[9px] text-slate-500 font-bold uppercase font-mono tracking-wider">
        <span>Report integrity: High</span>
        <span>•</span>
        <span>Meteo Engine v2.1</span>
      </div>
    </div>
  );
}
