import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatDayOfWeek, formatShortDate } from "../utils/formatDate";
import { TrendingUp, Sparkles } from "lucide-react";

interface TemperatureChartProps {
  forecast: {
    time: string[];
    temperature2mMax: number[];
    temperature2mMin: number[];
  };
}

export default function TemperatureChart({ forecast }: TemperatureChartProps) {
  const [unit, setUnit] = useState<"C" | "F">("C");

  // Format data for Recharts consuming
  const data = forecast.time.map((dateStr, index) => {
    const maxC = forecast.temperature2mMax[index];
    const minC = forecast.temperature2mMin[index];
    const maxF = (maxC * 9) / 5 + 32;
    const minF = (minC * 9) / 5 + 32;

    return {
      name: formatDayOfWeek(dateStr, true),
      date: formatShortDate(dateStr),
      max: unit === "C" ? Math.round(maxC) : Math.round(maxF),
      min: unit === "C" ? Math.round(minC) : Math.round(minF),
      maxC: Math.round(maxC),
      minC: Math.round(minC),
      maxF: Math.round(maxF),
      minF: Math.round(minF),
    };
  });

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between space-y-6">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
            <TrendingUp className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-slate-400 font-bold uppercase tracking-wider text-[10px] font-mono">
              Temperature Trend Viz
            </h2>
            <p className="text-lg font-black tracking-tight text-slate-800 leading-none mt-1">
              7-Day Trajectory
            </p>
          </div>
        </div>

        {/* Unit Selector Toggle */}
        <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/80 shrink-0 self-start sm:self-auto">
          <button
            id="btn-unit-c"
            onClick={() => setUnit("C")}
            className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
              unit === "C"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            &deg;C
          </button>
          <button
            id="btn-unit-f"
            onClick={() => setUnit("F")}
            className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
              unit === "F"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            &deg;F
          </button>
        </div>
      </div>

      {/* Chart container */}
      <div className="h-[240px] w-full pr-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="name"
              stroke="#94a3b8"
              fontSize={10}
              fontWeight={700}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={10}
              fontWeight={700}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}°`}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload;
                  return (
                    <div className="rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xl">
                      <p className="text-xs font-extrabold text-slate-900 font-mono">
                        {item.name} ({item.date})
                      </p>
                      <div className="mt-2 space-y-1 text-xs">
                        <div className="flex items-center gap-2 font-semibold">
                          <span className="h-2 w-2 rounded-full bg-red-500"></span>
                          <span className="text-slate-500">Max:</span>
                          <span className="font-extrabold text-slate-900">
                            {item.maxC}°C / {item.maxF}°F
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-semibold">
                          <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                          <span className="text-slate-500">Min:</span>
                          <span className="font-extrabold text-slate-900">
                            {item.minC}°C / {item.minF}°F
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={6}
              formatter={(value) => (
                <span className="text-[10px] font-bold text-slate-500 capitalize ml-1 font-mono">
                  {value === "max" ? "High Temp" : "Low Temp"}
                </span>
              )}
            />
            <Line
              type="monotone"
              dataKey="max"
              stroke="#ef4444"
              strokeWidth={3}
              dot={{ r: 3, stroke: "#ef4444", strokeWidth: 1, fill: "#fff" }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="min"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 3, stroke: "#3b82f6", strokeWidth: 1, fill: "#fff" }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-1.5 rounded-2xl bg-slate-50 p-3 text-[10px] font-bold text-slate-400 font-mono">
        <Sparkles className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
        <span>Interaction tip: Hover/tap points to view detailed thermodynamic indicators.</span>
      </div>
    </div>
  );
}
