"use client";
import { useStore } from "@/store/useStore";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Briefcase,
  CreditCard,
  PiggyBank,
} from "lucide-react";
import { motion } from "framer-motion";

export default function StatCards() {
  const { transactions } = useStore();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const currentBalance = income - expenses || 6558.85;
  const totalIncome = income || 10050.0;
  const totalExpenses = expenses || 3491.15;
  const netSavings = currentBalance;

  const stats = [
    {
      title: "Current Balance",
      amount: currentBalance,
      icon: Wallet,
      glowColor: "from-orange-600/20",
      accentBorder: "hover:border-orange-500/40",
      iconBg: "bg-orange-500",
      trend: "up",
    },
    {
      title: "Total Income",
      amount: totalIncome,
      icon: Briefcase,
      glowColor: "from-emerald-600/20",
      accentBorder: "hover:border-emerald-500/40",
      iconBg: "bg-emerald-500",
      trend: "up",
    },
    {
      title: "Total Expenses",
      amount: totalExpenses,
      icon: CreditCard,
      glowColor: "from-rose-600/20",
      accentBorder: "hover:border-rose-500/40",
      iconBg: "bg-rose-500",
      trend: "down",
    },
    {
      title: "Net Savings",
      amount: netSavings,
      icon: PiggyBank,
      glowColor: "from-blue-600/20",
      accentBorder: "hover:border-blue-500/40",
      iconBg: "bg-blue-500",
      trend: "up",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 p-1 w-full"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -6 }}
            className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border border-gray-800/30 bg-[#060a14] p-4 sm:p-5 lg:p-6 flex flex-col justify-between min-h-[130px] sm:h-[150px] transition-all duration-500 ease-out group hover:shadow-2xl hover:shadow-black/40 ${stat.accentBorder}`}
          >
            {/* Modern "Aura Glow" corner effect on Hover */}
            <div
              className={`absolute -bottom-10 -right-10 w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br ${stat.glowColor} to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
            />

            {/* Top Row: Icon and Title */}
            <div className="flex items-center gap-3 sm:gap-4 relative z-10">
              <div
                className={`p-2 sm:p-2.5 rounded-xl sm:rounded-2xl ${stat.iconBg} bg-opacity-10 border border-white/5 text-white flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500 flex-shrink-0`}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2]" />
              </div>
              <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest truncate">
                {stat.title}
              </p>
            </div>

            {/* Bottom Row: Amount and Interactive Trend */}
            <div className="flex items-end justify-between relative z-10 mt-3 sm:mt-0">
              <div className="flex flex-col min-w-0">
                <span className="text-[8px] sm:text-[10px] text-gray-600 font-bold mb-0.5">
                  AMOUNT
                </span>
                <h3 className="text-xl xs:text-2xl lg:text-3xl font-extrabold text-white tracking-tight group-hover:tracking-normal transition-all duration-500 truncate">
                  ${" "}
                  {stat.amount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </h3>
              </div>

              {/* Pill Indicator: Switched to outline glass look */}
              <div
                className={`flex items-center justify-center p-1.5 sm:p-2 rounded-lg sm:rounded-xl backdrop-blur-md border ${
                  stat.trend === "up"
                    ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
                    : "border-red-500/20 bg-red-500/5 text-red-400"
                } group-hover:bg-opacity-20 transition-all duration-300 flex-shrink-0`}
              >
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.5]" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.5]" />
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}