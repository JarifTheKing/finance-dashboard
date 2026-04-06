"use client";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import StatCards from "@/components/dashboard/StatCards";
import Charts from "@/components/dashboard/Charts";
import { Plus, X, Shield, Eye, Sparkles } from "lucide-react";
import QuickInsights from "@/components/dashboard/Insights";
import ModernTransactions from "@/components/dashboard/Transactions";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const { role, setRole, addTransaction } = useStore();

  // Modal open/close state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    amount: "",
    category: "Food",
    type: "expense",
  });

  // Submit Handler (Admin only)
  const handleSubmit = (e) => {
    e.preventDefault();
    const newTransaction = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
    };

    addTransaction(newTransaction);
    setFormData({ amount: "", category: "Food", type: "expense" });
    setIsModalOpen(false);
  };

  // 🌍 Global staggered orchestrator for loading the page
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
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
    <div className="relative min-h-screen bg-[#04060a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0a0f1d] via-[#04060a] to-[#04060a] text-white max-w-[1600px] mx-auto px-4 sm:px-6 py-6 overflow-x-hidden">
      {/* 🌌 Atmospheric Glows */}
      <div className="absolute top-[-100px] right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#CC600C]/10 blur-[100px] md:blur-[150px] pointer-events-none rounded-full z-0" />
      <div className="absolute bottom-1/4 left-[-100px] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-[#10B981]/5 blur-[80px] md:blur-[120px] pointer-events-none rounded-full z-0" />

      <div className="relative z-10 space-y-6 lg:space-y-8">
        {/* 🛠️ Header Area */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#CC600C] animate-pulse" />
              <span className="text-[10px] font-extrabold text-[#CC600C] uppercase tracking-widest">
                Workspace
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-0.5">
              Finance Dashboard
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Welcome back to your personal ledger.
            </p>
          </div>

          {/* Dynamic Role Switcher Badge */}
          <motion.div
            whileHover={{ scale: 1.02, borderColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 bg-[#0a0f1d]/80 border border-gray-800/60 px-4 py-2.5 rounded-2xl w-full sm:w-fit shadow-xl shadow-black/40 backdrop-blur-md transition-all duration-300 group cursor-pointer"
          >
            {role === "admin" ? (
              <Shield className="w-4 h-4 text-[#CC600C] group-hover:rotate-12 transition-transform duration-300 flex-shrink-0" />
            ) : (
              <Eye className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform duration-300 flex-shrink-0" />
            )}
            <div className="flex flex-col flex-grow sm:flex-grow-0">
              <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">
                Access Tier
              </span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-transparent text-xs font-black text-white focus:outline-none cursor-pointer pr-4 w-full"
              >
                <option value="admin" className="bg-[#0d1324] text-white">
                  Admin
                </option>
                <option value="viewer" className="bg-[#0d1324] text-white">
                  Viewer
                </option>
              </select>
            </div>
          </motion.div>
        </motion.div>

        {/* --- Master Grid Layout for Staggered Load --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 lg:space-y-8"
        >
          {/* --- Main Dashboard Content (Stat Cards) --- */}
          <motion.div variants={itemVariants}>
            <StatCards />
          </motion.div>

          {/* 🛠️ Charts & Insights Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Charts Container */}
            <motion.div
              variants={itemVariants}
              whileHover={{
                y: -6,
                borderColor: "rgba(204, 96, 12, 0.4)",
                boxShadow:
                  "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(204, 96, 12, 0.1)",
              }}
              className="lg:col-span-8 min-w-0 h-fit lg:h-[480px] bg-[#070a14]/60 backdrop-blur-sm border border-gray-800/40 rounded-3xl overflow-hidden shadow-xl shadow-black/30 transition-all duration-500 ease-out group relative cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#CC600C]/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <Charts />
            </motion.div>

            {/* Insights Container */}
            <motion.div
              variants={itemVariants}
              whileHover={{
                y: -6,
                borderColor: "rgba(16, 185, 129, 0.4)",
                boxShadow:
                  "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(16, 185, 129, 0.1)",
              }}
              className="lg:col-span-4 min-w-0 h-fit lg:h-[480px] bg-[#070a14]/60 backdrop-blur-sm border border-gray-800/40 rounded-3xl overflow-hidden shadow-xl shadow-black/30 transition-all duration-500 ease-out group relative cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <QuickInsights />
            </motion.div>
          </div>

          {/* 🧾 Custom Transactions Module (Recent Activity) */}
          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -5,
              borderColor: "rgba(255, 255, 255, 0.15)",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.6)",
            }}
            className="w-full bg-[#070a14]/60 backdrop-blur-sm border border-gray-800/40 rounded-3xl shadow-xl shadow-black/30 transition-all duration-500 ease-out cursor-pointer"
          >
            <ModernTransactions role={role} setIsModalOpen={setIsModalOpen} />
          </motion.div>
        </motion.div>
      </div>

      {/* --- 🛠️ Framer Motion Animated Modal --- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 22, stiffness: 250 }}
              className="bg-[#070a14] p-5 sm:p-8 rounded-3xl shadow-2xl shadow-black w-full max-w-md border border-gray-800/80 relative overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#CC600C]/10 blur-3xl pointer-events-none rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/[0.03] blur-3xl pointer-events-none rounded-full" />

              {/* Modal Header */}
              <div className="flex justify-between items-center mb-5 relative z-10 flex-shrink-0">
                <div>
                  <span className="text-[10px] font-extrabold text-[#CC600C] uppercase tracking-widest">
                    Entry Form
                  </span>
                  <h2 className="text-xl font-black text-white mt-0.5">
                    New Transaction
                  </h2>
                </div>
                <motion.button
                  whileHover={{
                    rotate: 90,
                    scale: 1.1,
                    borderColor: "rgba(255,255,255,0.2)",
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 bg-[#0a0f1d] border border-gray-800/60 text-gray-500 hover:text-white rounded-xl transition-all duration-300"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Scrollable Form Body (Essential for Mobile responsiveness) */}
              <form
                onSubmit={handleSubmit}
                className="space-y-5 relative z-10 overflow-y-auto pr-1 -mr-1 custom-scrollbar"
              >
                {/* Amount Field */}
                <div>
                  <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                    Amount (৳)
                  </label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    className="w-full p-3.5 bg-[#04060a] border border-gray-800/60 focus:border-[#CC600C]/50 text-white font-bold rounded-xl focus:outline-none transition-colors"
                    required
                  />
                </div>

                {/* Category Field */}
                <div>
                  <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full p-3.5 bg-[#04060a] border border-gray-800/60 focus:border-[#CC600C]/50 text-white font-bold rounded-xl focus:outline-none transition-colors cursor-pointer"
                    required
                  >
                    <option value="Food" className="bg-[#0a0f1d] text-white">
                      Food
                    </option>
                    <option value="Salary" className="bg-[#0a0f1d] text-white">
                      Salary
                    </option>
                    <option
                      value="Freelance"
                      className="bg-[#0a0f1d] text-white"
                    >
                      Freelance
                    </option>
                    <option
                      value="Shopping"
                      className="bg-[#0a0f1d] text-white"
                    >
                      Shopping
                    </option>
                    <option
                      value="Transport"
                      className="bg-[#0a0f1d] text-white"
                    >
                      Transport
                    </option>
                    <option
                      value="Entertainment"
                      className="bg-[#0a0f1d] text-white"
                    >
                      Entertainment
                    </option>
                  </select>
                </div>

                {/* Transaction Type Toggles */}
                <div>
                  <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mb-1.5">
                    Transaction Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      type="button"
                      whileHover={{
                        scale: 1.02,
                        borderColor: "rgba(239, 68, 68, 0.4)",
                      }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() =>
                        setFormData({ ...formData, type: "expense" })
                      }
                      className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all duration-300 ${
                        formData.type === "expense"
                          ? "bg-red-500/10 border-red-500/40 text-red-500 shadow-lg shadow-red-500/5"
                          : "border-gray-800/60 text-gray-500 hover:text-white hover:bg-white/[0.02]"
                      }`}
                    >
                      Expense
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{
                        scale: 1.02,
                        borderColor: "rgba(16, 185, 129, 0.4)",
                      }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() =>
                        setFormData({ ...formData, type: "income" })
                      }
                      className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all duration-300 ${
                        formData.type === "income"
                          ? "bg-[#10B981]/10 border-[#10B981]/40 text-[#10B981] shadow-lg shadow-[#10B981]/5"
                          : "border-gray-800/60 text-gray-500 hover:text-white hover:bg-white/[0.02]"
                      }`}
                    >
                      Income
                    </motion.button>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2 flex-shrink-0">
                  <motion.button
                    type="submit"
                    whileHover={{
                      scale: 1.02,
                      backgroundColor: "#e06a0d",
                      boxShadow: "0 0 20px 2px rgba(204, 96, 12, 0.3)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-[#CC600C] shadow-lg shadow-[#CC600C]/10 text-white text-sm font-bold rounded-xl transition-all duration-300"
                  >
                    Save Transaction
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
