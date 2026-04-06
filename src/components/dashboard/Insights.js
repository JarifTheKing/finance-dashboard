"use client";
import { useStore } from "@/store/useStore";
import { Filter, Zap, Target, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function QuickInsights() {
  const { transactions } = useStore();

  // 1. Calculate actual numbers for the visual ring
  const income =
    transactions
      .filter((t) => t.type === "income")
      .reduce((acc, curr) => acc + curr.amount, 0) || 10000;

  const expenses =
    transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, curr) => acc + curr.amount, 0) || 3500;

  const totalVolume = income + expenses;

  const incomePercent = Math.round((income / totalVolume) * 100);
  const expensePercent = Math.round((expenses / totalVolume) * 100);

  // SVG Circle math: radius=70, circumference = 2 * PI * r ≈ 440
  const circumference = 440;
  const incomeOffset = circumference - (incomePercent / 100) * circumference;

  // Rotate the expense bar so it starts exactly where income ends
  const expenseRotation = (incomePercent / 100) * 360;
  const expenseOffset = circumference - (expensePercent / 100) * circumference;

  // 🧠 2. DYNAMIC LOGIC: Find the highest expense category
  const expenseTransactions = transactions.filter((t) => t.type === "expense");

  const categoryTotals = expenseTransactions.reduce((acc, transaction) => {
    const category = transaction.category || "Uncategorized";
    acc[category] = (acc[category] || 0) + transaction.amount;
    return acc;
  }, {});

  // Find the key with the largest value
  let topCategory = "N/A";
  let topAmount = 0;

  const categories = Object.keys(categoryTotals);
  if (categories.length > 0) {
    topCategory = categories.reduce((a, b) =>
      categoryTotals[a] > categoryTotals[b] ? a : b,
    );
    topAmount = categoryTotals[topCategory];
  }

  const formattedTopAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(topAmount);

  // Parent container handles internal staggers after the page triggers it
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 16 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      className="bg-[#04070f] p-4 xs:p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-gray-800/20 shadow-2xl shadow-black/60 relative overflow-hidden flex flex-col justify-between min-h-[440px] md:h-[470px] w-full"
    >
      {/* 🌌 Atmospheric background glows to give depth */}
      <div className="absolute -top-10 -left-10 w-32 h-32 sm:w-40 sm:h-40 bg-[#10B981]/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-20 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-[#F1700E]/5 blur-3xl pointer-events-none rounded-full" />

      {/* 🔝 Header Section */}
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between relative z-10"
      >
        <div>
          <span className="text-[10px] font-extrabold text-[#10B981] uppercase tracking-widest">
            Live Metrics
          </span>
          <h3 className="text-lg sm:text-xl font-black text-white tracking-tight mt-0.5">
            Quick Insights
          </h3>
        </div>

        <motion.button 
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-1.5 sm:gap-2 bg-[#0a0f1d]/80 hover:bg-[#10B981]/10 border border-gray-800/40 hover:border-[#10B981]/30 transition-all duration-300 rounded-xl px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-gray-400 hover:text-white"
        >
          <Filter className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#10B981]" />
          <span>Monthly</span>
        </motion.button>
      </motion.div>

      {/* 📊 Central Glowing Segmented Ring */}
      <motion.div
        variants={itemVariants}
        className="relative flex items-center justify-center h-[180px] xs:h-[200px] my-1 sm:my-2"
      >
        {/* We use scale utilities to ensure it fits comfortably on micro-displays */}
        <div className="transform scale-90 xs:scale-100 transition-transform duration-300">
          <svg width="180" height="180" className="transform -rotate-90">
            <defs>
              <filter id="glow-income" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#10B981" floodOpacity="0.5" />
              </filter>
              <filter id="glow-expense" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#F1700E" floodOpacity="0.5" />
              </filter>
            </defs>

            {/* Underlay Track */}
            <circle cx="90" cy="90" r="70" stroke="#111827" strokeWidth="12" fill="transparent" />

            {/* Income Ring */}
            <motion.circle
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: incomeOffset }}
              transition={{ duration: 1.8, ease: [0.34, 1.56, 0.64, 1], delay: 0.5 }}
              cx="90"
              cy="90"
              r="70"
              stroke="#10B981"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={circumference}
              strokeLinecap="round"
              filter="url(#glow-income)"
            />

            {/* Expense Ring */}
            <motion.circle
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: expenseOffset }}
              transition={{ duration: 1.8, ease: [0.34, 1.56, 0.64, 1], delay: 0.7 }}
              cx="90"
              cy="90"
              r="70"
              stroke="#F1700E"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={circumference}
              strokeLinecap="round"
              filter="url(#glow-expense)"
              style={{
                transformOrigin: "90px 90px",
                transform: `rotate(${expenseRotation}deg)`,
              }}
            />
          </svg>

          {/* Glossy Inner Mask */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.9 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110px] h-[110px] bg-[#04070f] rounded-full flex flex-col items-center justify-center border border-gray-800/40 shadow-inner"
          >
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
              Net Ratio
            </span>
            <span className="text-3xl font-black text-white mt-0.5">
              {incomePercent}%
            </span>
          </motion.div>

          {/* Floating Futuristic Glass Badges */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="absolute top-0 right-0 flex items-center gap-1.5 bg-[#0a0f1d]/90 border border-[#10B981]/30 rounded-full px-2.5 py-1 shadow-lg backdrop-blur-sm"
          >
            <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
            <span className="text-xs font-black text-white">
              {incomePercent}%
            </span>
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="absolute bottom-0 left-0 flex items-center gap-1.5 bg-[#0a0f1d]/90 border border-[#F1700E]/30 rounded-full px-2.5 py-1 shadow-lg backdrop-blur-sm"
          >
            <span className="w-2 h-2 bg-[#F1700E] rounded-full animate-pulse" />
            <span className="text-xs font-black text-white">
              {expensePercent}%
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* 💡 Lower Dynamic Feed */}
      <div className="space-y-2.5 sm:space-y-3 relative z-10">
        {/* Insight Card 1 */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02, backgroundColor: "rgba(10, 15, 29, 0.8)", borderColor: "rgba(241, 112, 14, 0.3)" }}
          className="group relative flex items-start gap-3 sm:gap-4 p-3 sm:p-3.5 bg-[#0a0f1d]/40 border border-gray-800/30 rounded-xl sm:rounded-2xl transition-all duration-300 cursor-pointer"
        >
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-[#F1700E] rounded-r-full opacity-70 group-hover:opacity-100 transition-opacity" />

          <div className="p-2 sm:p-2.5 bg-orange-600/10 border border-orange-500/10 rounded-xl text-[#F1700E] group-hover:scale-110 transition-transform flex-shrink-0">
            <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider">
                Top Spend Burn
              </h4>
              <ArrowUpRight className="h-3.5 w-3.5 text-gray-700 group-hover:text-[#F1700E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0" />
            </div>
            <p className="text-[11px] sm:text-xs font-semibold text-gray-400 mt-0.5 sm:mt-1 leading-relaxed">
              Your biggest expense category so far is{" "}
              <span className="text-white font-bold">{topCategory}</span> (
              {formattedTopAmount}).
            </p>
          </div>
        </motion.div>

        {/* Insight Card 2 */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02, backgroundColor: "rgba(10, 15, 29, 0.8)", borderColor: "rgba(16, 185, 129, 0.3)" }}
          className="group relative flex items-start gap-3 sm:gap-4 p-3 sm:p-3.5 bg-[#0a0f1d]/40 border border-gray-800/30 rounded-xl sm:rounded-2xl transition-all duration-300 cursor-pointer"
        >
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-[#10B981] rounded-r-full opacity-70 group-hover:opacity-100 transition-opacity" />

          <div className="p-2 sm:p-2.5 bg-emerald-600/10 border border-emerald-500/10 rounded-xl text-[#10B981] group-hover:scale-110 transition-transform flex-shrink-0">
            <Target className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider">
                Income Runway
              </h4>
              <ArrowUpRight className="h-3.5 w-3.5 text-gray-700 group-hover:text-[#10B981] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0" />
            </div>
            <p className="text-[11px] sm:text-xs font-semibold text-gray-400 mt-0.5 sm:mt-1 leading-relaxed">
              {income >= expenses
                ? "Your incoming cash flow exceeds active expenses. Great job!"
                : "Your spending currently outweighs your income. Let's optimize it."}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}