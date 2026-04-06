"use client";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import { PiggyBank, Plus, Pencil, Trash2, X } from "lucide-react";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";

export default function BudgetsPage() {
  const { transactions } = useStore();

  // 1. Working State for Budgets & Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [budgets, setBudgets] = useState([
    { category: "Food", limit: 500, color: "brand" }, // Updated default to brand
    { category: "Shopping", limit: 300, color: "indigo" },
    { category: "Transport", limit: 150, color: "emerald" },
    { category: "Entertainment", limit: 200, color: "pink" },
  ]);

  const [newBudget, setNewBudget] = useState({
    category: "Food",
    limit: "",
    color: "brand", // Updated default to brand
  });

  // 2. SweetAlert2 Delete Confirmation
  const handleDelete = (category) => {
    Swal.fire({
      title: "Are you sure?",
      text: `You are about to delete the ${category} budget!`,
      icon: "warning",
      showCancelButton: true,
      background: "#0a0f1d",
      color: "#fff",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#374151",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setBudgets(budgets.filter((b) => b.category !== category));
        Swal.fire({
          title: "Deleted!",
          text: "Your budget has been deleted.",
          icon: "success",
          background: "#0a0f1d",
          color: "#fff",
          confirmButtonColor: "#F1700E", // Swapped to brand orange
        });
      }
    });
  };

  // 3. Handle Add Budget Submit
  const handleAddBudget = (e) => {
    e.preventDefault();
    if (!newBudget.limit) return;

    // Check if category already exists
    const exists = budgets.some((b) => b.category === newBudget.category);
    if (exists) {
      Swal.fire({
        title: "Heads up!",
        text: "A budget for this category already exists.",
        icon: "error",
        background: "#0a0f1d",
        color: "#fff",
        confirmButtonColor: "#F1700E", // Swapped to brand orange
      });
      return;
    }

    setBudgets([
      ...budgets,
      { ...newBudget, limit: parseFloat(newBudget.limit) },
    ]);
    setNewBudget({ category: "Food", limit: "", color: "brand" }); // Reset with brand
    setIsModalOpen(false);

    Swal.fire({
      title: "Success!",
      text: "Budget created successfully.",
      icon: "success",
      background: "#0a0f1d",
      color: "#fff",
      confirmButtonColor: "#10b981",
    });
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Budgets
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Set and manage limits for your spending categories.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-brand to-orange-500 text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-brand/20 active:scale-95 transition-all duration-200 flex items-center gap-1.5 justify-center"
        >
          <Plus className="w-4 h-4" /> Create Budget
        </button>
      </div>

      {/* Grid of Budget Progress Cards */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <AnimatePresence>
          {budgets.map((budget) => {
            const spent = transactions
              ?.filter((tx) => tx.category === budget.category && tx.type === "expense")
              .reduce((acc, tx) => acc + tx.amount, 0) || 0;

            const percentage = Math.min(Math.round((spent / budget.limit) * 100), 100);
            const isOverBudget = spent > budget.limit;

            // Added 'brand' to color map mapped to tailwind config variable
            const colorMap = {
              brand: "bg-brand text-brand",
              indigo: "bg-indigo-600 text-indigo-500",
              emerald: "bg-emerald-600 text-emerald-500",
              pink: "bg-pink-600 text-pink-500",
            };
            
            const [bgColor, textColor] = colorMap[budget.color].split(" ");

            return (
              <motion.div
                key={budget.category}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0a0f1d] p-6 rounded-2xl border border-gray-800/40 shadow-xl shadow-black/10 hover:border-gray-700/50 transition-colors"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 bg-opacity-10 rounded-xl bg-white/[0.05]`}>
                      <PiggyBank className={`w-5 h-5 ${textColor}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {budget.category}
                      </h3>
                      <p className="text-xs text-gray-500">Monthly Limit</p>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <button className="p-2 text-gray-500 hover:text-white hover:bg-white/[0.02] rounded-lg transition">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(budget.category)}
                      className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Amount Display */}
                <div className="flex justify-between items-baseline mb-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-white">${spent.toFixed(2)}</span>
                    <span className="text-sm text-gray-500">/ ${budget.limit}</span>
                  </div>
                  <span className={`text-sm font-medium ${isOverBudget ? "text-red-500" : "text-gray-400"}`}>
                    {percentage}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-[#070b19] h-3 rounded-full overflow-hidden border border-gray-800/20">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`${isOverBudget ? "bg-red-500" : bgColor} h-full rounded-full`} 
                  ></motion.div>
                </div>

                {/* Warning Text */}
                {isOverBudget && (
                  <p className="text-xs text-red-500 mt-2 font-medium">
                    🚨 Watch out! You have exceeded your budget for this category.
                  </p>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Modal for Creating a New Budget */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0a0f1d] p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-800/40"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Create Budget</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddBudget} className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Category
                  </label>
                  <select
                    value={newBudget.category}
                    onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
                    className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:border-brand focus:outline-none cursor-pointer transition"
                  >
                    <option value="Food">Food</option>
                    <option value="Salary">Salary</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Transport">Transport</option>
                    <option value="Entertainment">Entertainment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Limit ($)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g., 200"
                    value={newBudget.limit}
                    onChange={(e) => setNewBudget({ ...newBudget, limit: e.target.value })}
                    className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:border-brand focus:outline-none transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Accent Color
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {["brand", "indigo", "emerald", "pink"].map((color) => {
                      const bgClasses = {
                        brand: "bg-brand", // Calls the config variable
                        indigo: "bg-indigo-600",
                        emerald: "bg-emerald-600",
                        pink: "bg-pink-600"
                      };
                      return (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setNewBudget({ ...newBudget, color })}
                          className={`h-10 w-full rounded-lg ${bgClasses[color]} transition-all duration-200 ${
                            newBudget.color === color 
                              ? "ring-2 ring-white ring-offset-4 ring-offset-[#0a0f1d]" 
                              : "opacity-70 hover:opacity-100"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-brand to-orange-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-brand/20 transition active:scale-95"
                  >
                    Save Budget
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}