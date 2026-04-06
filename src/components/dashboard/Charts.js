"use client";
import { monthlyData } from "@/utils/mockData";
import { Calendar, ArrowUpRight } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Charts() {
  return (
    <div className="rounded-2xl sm:rounded-3xl border border-gray-800/20 bg-[#04070f] p-4 xs:p-5 sm:p-7 shadow-2xl shadow-black/60 relative overflow-hidden w-full max-w-7xl mx-auto">
      {/* 🌌 Background ambient "Glows" to set an expensive mood */}
      <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-[#10B981]/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-[#F1700E]/5 blur-3xl pointer-events-none rounded-full" />

      {/* 🔝 Header Section */}
      <div className="mb-6 sm:mb-8 md:mb-10 flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
        <div>
          <span className="text-[10px] font-extrabold text-[#10B981] uppercase tracking-widest">
            Analytics
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
            Earnings Trend
          </h3>
          <p className="text-xs font-semibold text-gray-600 mt-1 max-w-sm">
            Track your net cashflow volume across the month.
          </p>
        </div>

        {/* Dynamic Controls Layout */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Neon Floating Glass Legend Box */}
          <div className="flex items-center gap-3 sm:gap-4 bg-[#0a0f1d]/60 backdrop-blur-md border border-gray-800/40 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold w-full xs:w-auto justify-center xs:justify-start">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-lg shadow-[#10B981]/50" />
              <span className="text-gray-300">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F1700E] shadow-lg shadow-[#F1700E]/50" />
              <span className="text-gray-400">Expenses</span>
            </div>
          </div>

          {/* Calendar Pill Button */}
          <button className="flex items-center justify-center gap-2 bg-[#0a0f1d]/60 hover:bg-[#10B981]/10 border border-gray-800/40 hover:border-[#10B981]/30 transition-all duration-300 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold text-gray-400 hover:text-white w-full xs:w-auto">
            <Calendar className="h-3.5 w-3.5 text-[#10B981]" />
            <span>April 2026</span>
          </button>
        </div>
      </div>

      {/* 📊 High-Definition Chart Area */}
      {/* Aspect ratio keeps it proportioned on giant screens, min/max heights lock it in on mobile */}
      <div className="w-full h-[280px] xs:h-[320px] sm:h-[360px] md:h-[400px] lg:h-[450px] relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={monthlyData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="glowIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.4} />
                <stop offset="40%" stopColor="#10B981" stopOpacity={0.1} />
                <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="glowExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F1700E" stopOpacity={0.3} />
                <stop offset="50%" stopColor="#F1700E" stopOpacity={0.05} />
                <stop offset="100%" stopColor="#F1700E" stopOpacity={0} />
              </linearGradient>

              <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
                <feDropShadow
                  dx="0"
                  dy="10"
                  stdDeviation="10"
                  floodColor="#000000"
                  floodOpacity="0.5"
                />
              </filter>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#1f2937"
              vertical={false}
              opacity={0.2}
            />

            <XAxis
              dataKey="month"
              stroke="#4b5563"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 10, fontWeight: 700, fill: "#4b5563" }}
              dy={10}
            />

            <YAxis
              stroke="#4b5563"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 10, fontWeight: 700, fill: "#4b5563" }}
              dx={-5}
              tickFormatter={(value) =>
                value >= 1000 ? `${value / 1000}k` : value
              }
            />

            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-[#04070f]/95 backdrop-blur-xl border border-gray-800/60 rounded-xl p-3 sm:p-4 shadow-3xl max-w-[200px] sm:max-w-none">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <p className="text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-widest">
                          {label}
                        </p>
                        <span className="flex items-center text-[9px] sm:text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 px-1 sm:px-1.5 py-0.5 rounded">
                          <ArrowUpRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-0.5" /> STATS
                        </span>
                      </div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <div className="flex items-center justify-between gap-4 sm:gap-8">
                          <span className="text-[11px] sm:text-xs font-bold text-gray-300 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#10B981] shadow-md shadow-[#10B981]/50" />{" "}
                            Income
                          </span>
                          <span className="text-xs sm:text-sm font-black text-white">
                            ${payload[0].value.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:gap-8">
                          <span className="text-[11px] sm:text-xs font-bold text-gray-400 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#F1700E] shadow-md shadow-[#F1700E]/50" />{" "}
                            Expenses
                          </span>
                          <span className="text-xs sm:text-sm font-black text-white">
                            ${payload[1].value.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
              cursor={{ stroke: "rgba(255,255,255,0.05)", strokeWidth: 2 }}
            />

            <Area
              type="monotone"
              dataKey="income"
              stroke="#10B981"
              fillOpacity={1}
              fill="url(#glowIncome)"
              strokeWidth={3}
              filter="url(#shadow)"
              dot={{
                r: 4,
                fill: "#04070f",
                stroke: "#10B981",
                strokeWidth: 2.5,
                fillOpacity: 1,
              }}
              activeDot={{
                r: 6,
                fill: "#10B981",
                stroke: "#04070f",
                strokeWidth: 2.5,
                shadow: "0px 0px 10px #10B981",
              }}
            />

            <Area
              type="monotone"
              dataKey="expense"
              stroke="#F1700E"
              fillOpacity={1}
              fill="url(#glowExpense)"
              strokeWidth={2}
              filter="url(#shadow)"
              dot={{
                r: 3,
                fill: "#04070f",
                stroke: "#F1700E",
                strokeWidth: 2,
                fillOpacity: 1,
              }}
              activeDot={{
                r: 5,
                fill: "#F1700E",
                stroke: "#04070f",
                strokeWidth: 2.5,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}