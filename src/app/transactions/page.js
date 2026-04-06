"use client";
import TransactionTable from "./TransactionTable";
import FilterBar from "./FilterBar";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function TransactionsPage() {
  return (
    <div className="space-y-6 md:space-y-8 min-h-screen bg-[#050507] p-5 sm:p-6 md:p-10 text-white antialiased">
      <div className="max-w-[1400px] mx-auto space-y-6 md:space-y-8">
        {/* 🔝 Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -15, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-1"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#f1700e]" />
            <span className="text-[10px] font-extrabold text-[#f1700e] uppercase tracking-widest">
              Ledger Master Protocol
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
            Global Transactions<span className="text-[#f1700e]">.</span>
          </h1>
          <p className="text-gray-600 text-xs font-medium uppercase tracking-wide">
            Node Access: Admin <span className="text-gray-800 mx-1">|</span>{" "}
            Monitor and manage your network streams
          </p>
        </motion.div>

        {/* 🎛️ Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <FilterBar />
        </motion.div>

        {/* 📊 Main Table Container */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="border border-gray-900/60 rounded-2xl overflow-hidden bg-[#0a0a0c] shadow-2xl shadow-black/50"
        >
          <TransactionTable />
        </motion.div>
      </div>
    </div>
  );
}
