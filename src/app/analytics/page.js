"use client";
import { useStore } from "@/store/useStore";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  ArrowUpRight,
} from "lucide-react";
import Charts from "@/components/dashboard/Charts";
import { motion } from "framer-motion";

export default function AnalyticsPage() {
  const { transactions } = useStore();

  // 🧮 Calculate analytical data from your global store
  const totalIncome =
    transactions
      ?.filter((tx) => tx.type === "income")
      .reduce((acc, tx) => acc + tx.amount, 0) || 0;

  const totalExpense =
    transactions
      ?.filter((tx) => tx.type === "expense")
      .reduce((acc, tx) => acc + tx.amount, 0) || 0;

  const netSavings = totalIncome - totalExpense;

  // 📊 Calculate Dynamic Percentages for Categories
  const getCategoryPercentage = (categoryName) => {
    if (!totalExpense) return 0;
    const categoryTotal = transactions
      ?.filter((tx) => tx.type === "expense" && tx.category === categoryName)
      .reduce((acc, tx) => acc + tx.amount, 0) || 0;
    
    return Math.round((categoryTotal / totalExpense) * 100) || 0;
  };

  const foodPct = getCategoryPercentage("Food");
  const salaryPct = getCategoryPercentage("Salary"); // Example fallback
  const freelancePct = getCategoryPercentage("Freelance");

  // 🎬 Staggered Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  return (
    <motion.div 
      className="space-y-6 lg:space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {/* --- Header --- */}
      <motion.div variants={cardVariants}>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Financial Analytics
        </h1>
        <p className="text-gray-600 text-sm mt-1 font-medium">
          Deep dive into your incoming protocols and physical spending streams.
        </p>
      </motion.div>

      {/* --- Analytics Cards Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
        {/* Net Savings (Brand Accent) */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ scale: 1.02, backgroundColor: "rgba(241, 112, 14, 0.02)" }}
          className="relative bg-[#0E0E11] p-6 rounded-xl border border-gray-900 shadow-xl overflow-hidden cursor-pointer transition-colors duration-300"
        >
          <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#F1700E]/40 to-transparent" />
          <div className="flex justify-between items-start mb-5">
            <div className="p-3 bg-[#F1700E]/5 border border-[#F1700E]/20 rounded-xl">
              <DollarSign className="w-5 h-5 text-[#F1700E]" />
            </div>
            <span className="text-[10px] font-extrabold text-emerald-500 bg-[#10B981]/5 border border-[#10B981]/10 px-2.5 py-1.5 rounded-md flex items-center gap-1 uppercase tracking-wide">
              <ArrowUpRight className="w-3.5 h-3.5" /> +12%
            </span>
          </div>
          <p className="text-[10px] font-extrabold text-gray-600 uppercase tracking-widest">
            Net Savings
          </p>
          <h3 className="text-2xl font-black text-white mt-1.5 tracking-tight">
            ৳{netSavings.toLocaleString()}
          </h3>
        </motion.div>

        {/* Total Income Breakdown */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ scale: 1.02, backgroundColor: "rgba(16, 185, 129, 0.02)" }}
          className="relative bg-[#0E0E11] p-6 rounded-xl border border-gray-900 shadow-xl overflow-hidden cursor-pointer transition-colors duration-300"
        >
          <div className="flex justify-between items-start mb-5">
            <div className="p-3 bg-[#10B981]/5 border border-[#10B981]/20 rounded-xl">
              <TrendingUp className="w-5 h-5 text-[#10B981]" />
            </div>
          </div>
          <p className="text-[10px] font-extrabold text-gray-600 uppercase tracking-widest">
            Total Income
          </p>
          <h3 className="text-2xl font-black text-white mt-1.5 tracking-tight">
            ৳{totalIncome.toLocaleString()}
          </h3>
        </motion.div>

        {/* Total Spending Breakdown */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ scale: 1.02, backgroundColor: "rgba(239, 68, 68, 0.02)" }}
          className="relative bg-[#0E0E11] p-6 rounded-xl border border-gray-900 shadow-xl overflow-hidden cursor-pointer transition-colors duration-300 sm:col-span-2 md:col-span-1"
        >
          <div className="flex justify-between items-start mb-5">
            <div className="p-3 bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-xl">
              <TrendingDown className="w-5 h-5 text-[#EF4444]" />
            </div>
          </div>
          <p className="text-[10px] font-extrabold text-gray-600 uppercase tracking-widest">
            Total Spending
          </p>
          <h3 className="text-2xl font-black text-white mt-1.5 tracking-tight">
            ৳{totalExpense.toLocaleString()}
          </h3>
        </motion.div>
      </div>

      {/* --- Charts & Visual Split Section --- */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div 
          variants={cardVariants}
          className="xl:col-span-2 w-full min-w-0 bg-[#0E0E11] p-6 rounded-xl border border-gray-900 shadow-xl"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Spending Over Time
            </h2>
            <span className="text-[10px] font-extrabold text-gray-600 uppercase tracking-widest border border-gray-900 px-3 py-1 rounded-md">
              LIVE SIMULATION
            </span>
          </div>
          <div className="w-full">
            <Charts />
          </div>
        </motion.div>

        {/* Category Breakdown (Vertical Progress bars) */}
        <motion.div 
          variants={cardVariants}
          className="bg-[#0E0E11] p-6 rounded-xl border border-gray-900 shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-6">
              <PieChart className="w-4 h-4 text-[#F1700E]" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Category Split
              </h3>
            </div>

            <div className="space-y-5">
              {/* Food & Drinks */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">🍔 Food</span>
                  <span className="text-white font-black">{foodPct}%</span>
                </div>
                <div className="w-full bg-[#050507] h-1.5 rounded-full overflow-hidden border border-gray-900">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${foodPct}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="bg-[#F1700E] h-full rounded-full shadow-[0_0_8px_rgba(241,112,14,0.3)]"
                  />
                </div>
              </div>

              {/* Freelance Work */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">🛍️ Freelance</span>
                  <span className="text-white font-black">{freelancePct}%</span>
                </div>
                <div className="w-full bg-[#050507] h-1.5 rounded-full overflow-hidden border border-gray-900">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${freelancePct}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="bg-gray-600 h-full rounded-full"
                  />
                </div>
              </div>

              {/* Salary Operations */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">💼 Salary</span>
                  <span className="text-white font-black">{salaryPct}%</span>
                </div>
                <div className="w-full bg-[#050507] h-1.5 rounded-full overflow-hidden border border-gray-900">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${salaryPct}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                    className="bg-gray-800 h-full rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-[10px] font-bold text-gray-700 uppercase tracking-widest mt-6 text-center">
            Proportions mapped to current active ledger.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}