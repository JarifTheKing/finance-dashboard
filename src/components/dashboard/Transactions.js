"use client";
import React from "react";
import {
  Plus,
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
  Trash2,
  ExternalLink,
  Lock,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";

export default function ModernTransactions({ role, setIsModalOpen }) {
  const { transactions, deleteTransaction } = useStore();
  const isAdmin = role === "admin";

  // --- 🌟 Supercharged SweetAlert Handlers ---
  const handleViewDetails = (tx) => {
    Swal.fire({
      title: `<span style="color: white; font-family: inherit; font-size: 1.25rem; font-weight: 900;">${tx.title || tx.category}</span>`,
      html: `
        <div style="color: #9CA3AF; font-size: 0.85rem; line-height: 1.6;">
          <p style="margin-bottom: 4px;"><strong style="color: #6B7280;">CATEGORY:</strong> ${tx.category}</p>
          <p><strong style="color: #6B7280;">AMOUNT:</strong> 
            <span style="color: ${tx.type === "income" ? "#10B981" : "#EF4444"}; font-weight: bold;">
              ${tx.type === "income" ? "+" : "-"}$${Math.abs(tx.amount).toFixed(2)}
            </span>
          </p>
        </div>
      `,
      background: "#04070f",
      border: "1px solid rgba(255, 106, 0, 0.2)",
      confirmButtonColor: "#CC600C",
      confirmButtonText: "Acknowledge",
      showClass: {
        popup: "animate__animated animate__zoomIn animate__faster",
      },
      hideClass: {
        popup: "animate__animated animate__zoomOut animate__faster",
      },
      customClass: {
        popup:
          "rounded-2xl border border-gray-800/40 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-md",
        confirmButton:
          "text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-lg",
      },
    });
  };

  const handleDelete = (tx) => {
    if (!isAdmin) return; // Guard clause

    Swal.fire({
      title:
        '<span style="color: white; font-weight: 900;">SECURE DELETE?</span>',
      text: "This operation is irreversible across the master ledger.",
      icon: "warning",
      iconColor: "#EF4444",
      background: "#04070f",
      showCancelButton: true,
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "rgba(156, 163, 175, 0.05)",
      confirmButtonText: "Confirm Erasure",
      cancelButtonText:
        '<span style="color: #9CA3AF; font-weight: bold;">Abort</span>',
      showClass: {
        popup: "animate__animated animate__fadeInDown animate__faster",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutUp animate__faster",
      },
      customClass: {
        popup:
          "rounded-2xl border border-red-900/20 shadow-[0_20px_50px_rgba(0,0,0,0.7)]",
        confirmButton:
          "text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg",
        cancelButton:
          "text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg border border-gray-800/60",
      },
    }).then((result) => {
      if (result.isConfirmed && deleteTransaction) {
        deleteTransaction(tx.id);
        Swal.fire({
          title: '<span style="color: white; font-weight: 900;">ERASED!</span>',
          text: "Node state updated successfully.",
          icon: "success",
          iconColor: "#10B981",
          background: "#04070f",
          confirmButtonColor: "#CC600C",
          customClass: {
            popup: "rounded-2xl border border-gray-800/40 shadow-2xl",
            confirmButton:
              "text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg",
          },
        });
      }
    });
  };

  // 🚀 Parent Stagger Animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  // 🚀 Supercharged Child Item Animation (Snappy spring physics)
  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.85,
      x: -50,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  };

  return (
    <div
      className={`p-4 xs:p-5 lg:p-6 rounded-2xl sm:rounded-3xl border shadow-2xl shadow-black/60 relative overflow-hidden flex flex-col justify-between h-full min-h-[400px] transition-all duration-500 ${
        isAdmin
          ? "bg-[#04070f] border-gray-800/20"
          : "bg-[#03050a] border-gray-900/40"
      }`}
    >
      {/* 🌌 Atmospheric backdrop glows */}
      <div
        className="absolute -top-10 -left-10 w-40 h-40 pointer-events-none rounded-full transition-colors duration-500 blur-3xl"
        className={`absolute -top-10 -left-10 w-40 h-40 blur-3xl pointer-events-none rounded-full ${
          isAdmin ? "bg-[#CC600C]/10" : "bg-emerald-500/[0.03]"
        }`}
      />

      {/* 🔝 Responsive Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5 lg:mb-6 relative z-10">
        <div className="max-w-full truncate">
          <span
            className={`text-[9px] xs:text-[10px] font-extrabold uppercase tracking-[0.2em] ${
              isAdmin ? "text-[#CC600C]" : "text-emerald-500"
            }`}
          >
            {isAdmin ? "Master Ledger" : "Auditor View"}
          </span>
          <h2 className="text-base xs:text-lg sm:text-xl font-black text-white tracking-tight mt-0.5 flex items-center gap-2">
            Recent Activity
            {!isAdmin && (
              <Lock className="w-3.5 h-3.5 text-gray-700 flex-shrink-0" />
            )}
          </h2>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          {/* Filter Button */}
          <motion.button
            whileHover={{
              scale: 1.03,
              backgroundColor: "rgba(31, 41, 55, 0.3)",
            }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#0a0f1d]/80 hover:bg-gray-800/40 border border-gray-800/60 transition-all rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-[10px] xs:text-xs font-bold text-gray-400 hover:text-white"
          >
            <Filter className="h-3 w-3 xs:h-3.5 xs:w-3.5" />
            <span>Filter</span>
          </motion.button>

          {/* Role Action Button */}
          {isAdmin && (
            <motion.button
              whileHover={{
                scale: 1.03,
                boxShadow: "0 10px 20px -10px rgba(204, 96, 12, 0.4)",
              }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 sm:flex-none px-3 sm:px-5 py-2 sm:py-2.5 bg-[#CC600C] hover:bg-[#e06a0d] text-white text-[10px] xs:text-xs font-bold rounded-lg sm:rounded-xl transition-colors flex items-center gap-1.5 justify-center"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus className="w-3 w-3 xs:w-4 xs:h-4 flex-shrink-0" />
              <span className="whitespace-nowrap">Add Entry</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* 🧾 Responsive Transactions Feed */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full space-y-2 xs:space-y-3 max-h-[380px] overflow-y-auto pr-1 relative z-10 flex-grow custom-scrollbar"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: isAdmin ? "#1f2937 #04070f" : "#111827 #03050a",
        }}
      >
        <AnimatePresence initial={false}>
          {transactions?.map((tx) => {
            const isIncome = tx.type === "income";

            return (
              <motion.div
                key={tx.id}
                layout="position"
                variants={itemVariants}
                whileHover={
                  isAdmin
                    ? {
                        backgroundColor: "rgba(10, 15, 29, 0.8)",
                        borderColor: "rgba(31, 41, 55, 0.6)",
                      }
                    : {}
                }
                className={`group relative flex flex-col xs:flex-row xs:items-center justify-between gap-3 p-3 xs:p-3.5 bg-[#0a0f1d]/40 border border-gray-800/20 rounded-xl sm:rounded-2xl transition-all duration-300 ${
                  isAdmin ? "cursor-pointer" : "cursor-default"
                }`}
                onClick={() => !isAdmin && handleViewDetails(tx)}
              >
                {/* Dynamic Left Border Ribbon */}
                <div
                  className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/4 rounded-r-full transition-opacity ${
                    isAdmin
                      ? "opacity-70 group-hover:opacity-100"
                      : "opacity-40"
                  } ${isIncome ? "bg-[#10B981]" : "bg-[#EF4444]"}`}
                />

                <div className="flex items-center gap-2.5 xs:gap-4 pl-1.5 sm:pl-2 min-w-0">
                  {/* Dynamic Icon Wrapper */}
                  <div
                    className={`p-1.5 xs:p-2.5 rounded-lg xs:rounded-xl border transition-colors flex-shrink-0 ${
                      isIncome
                        ? `bg-[#10B981]/10 border-[#10B981]/10 text-[#10B981] ${isAdmin && "group-hover:bg-[#10B981]/20"}`
                        : `bg-[#EF4444]/10 border-[#EF4444]/10 text-[#EF4444] ${isAdmin && "group-hover:bg-[#EF4444]/20"}`
                    }`}
                  >
                    {isIncome ? (
                      <ArrowDownLeft className="w-3 h-3 xs:w-4 xs:h-4" />
                    ) : (
                      <ArrowUpRight className="w-3 h-3 xs:w-4 xs:h-4" />
                    )}
                  </div>

                  {/* Core Meta Details */}
                  <div className="min-w-0">
                    <h4 className="text-xs xs:text-sm font-bold text-white tracking-tight truncate max-w-[120px] xs:max-w-none">
                      {tx.title || tx.category}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[8px] xs:text-[9px] font-extrabold uppercase text-gray-600 tracking-wider truncate">
                        {tx.category}
                      </span>
                      <span className="text-gray-700 text-[8px] xs:text-[10px]">
                        •
                      </span>
                      <span className="text-[9px] xs:text-xs font-medium text-gray-500 whitespace-nowrap">
                        {tx.time || "Just now"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action operations and Amount */}
                <div className="flex items-center justify-between xs:justify-end gap-3 xs:gap-5 pl-8 xs:pl-0">
                  <span
                    className={`text-xs xs:text-sm font-black tracking-tight ${
                      isIncome ? "text-[#10B981]" : "text-white"
                    }`}
                  >
                    {isIncome ? "+" : "-"}${Math.abs(tx.amount).toFixed(2)}
                  </span>

                  {/* Quick Action Icon buttons - HIDDEN FOR VIEWERS */}
                  {isAdmin && (
                    <div className="flex items-center gap-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewDetails(tx);
                        }}
                        className="p-1 xs:p-1.5 bg-[#04070f] border border-gray-800/60 rounded-md xs:rounded-lg text-gray-500 hover:text-white hover:border-gray-700 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3 xs:w-3.5 xs:h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(tx);
                        }}
                        className="p-1 xs:p-1.5 bg-[#04070f] border border-gray-800/60 rounded-md xs:rounded-lg text-gray-500 hover:text-red-500 hover:border-red-500/30 transition-colors"
                      >
                        <Trash2 className="w-3 h-3 xs:w-3.5 xs:h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Fallback empty state */}
        {(!transactions || transactions.length === 0) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-10 border border-dashed border-gray-800/40 rounded-2xl mx-1"
          >
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest text-center">
              No recent entries
            </span>
            <p className="text-[10px] xs:text-xs font-medium text-gray-700 mt-1 text-center">
              Transactions you add will appear here.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
