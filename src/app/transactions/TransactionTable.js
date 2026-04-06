"use client";
import { useStore } from "@/store/useStore";
import { Download, Trash2, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";

function InteractiveRow({ children, isIncome }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  // Track screen width to disable calculations on mobile
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  function handleMouseMove(event) {
    if (isMobile) return; // Do not run expensive calculations on mobile touch
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      // Apply 3D perspective only to larger screens
      style={{ 
        rotateX: isMobile ? 0 : rotateX, 
        rotateY: isMobile ? 0 : rotateY, 
        transformStyle: "preserve-3d" 
      }}
      whileHover={!isMobile ? { backgroundColor: "rgba(255, 255, 255, 0.01)", z: 5 } : {}}
      className="relative flex flex-col md:grid md:grid-cols-12 gap-4 items-start md:items-center px-5 md:px-8 py-5 cursor-pointer transition-colors duration-200 bg-[#0E0E11] md:bg-transparent rounded-xl md:rounded-none border border-gray-900 md:border-none shadow-lg md:shadow-none"
    >
      <div className={`absolute left-0 top-0 h-full w-[3px] rounded-r-md ${isIncome ? "bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.3)]" : "bg-[#EF4444] shadow-[0_0_10px_rgba(239,68,68,0.3)]"}`} />
      {children}
    </motion.div>
  );
}

function ScrambleText({ text }) {
  const [displayText, setDisplayText] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#________";

  const scramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(() =>
        text.split("").map((letter, index) => {
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 25);
  };

  return (
    <span onMouseEnter={scramble} className="font-mono">
      {displayText}
    </span>
  );
}

export default function TransactionTable() {
  const { transactions, setTransactions } = useStore(); // Extracted setter to update UI on delete

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.04, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  // 🔥 SWEETALERT HANDLER
  const handleDelete = (id, title) => {
    Swal.fire({
      title: "Are you sure?",
      text: `You are about to delete transaction: ${title || "External Entity"}`,
      icon: "warning",
      showCancelButton: true,
      background: "#0E0E11",
      color: "#FFFFFF",
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#1F2937",
      confirmButtonText: "Yes, wipe it!",
      cancelButtonText: "Cancel",
      customClass: {
        popup: 'border border-gray-800 rounded-2xl shadow-2xl',
        title: 'font-extrabold tracking-tight text-xl',
        confirmButton: 'rounded-lg text-xs font-bold uppercase px-4 py-2',
        cancelButton: 'rounded-lg text-xs font-bold uppercase px-4 py-2'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Run update on your global store
        const updatedTransactions = transactions.filter(tx => tx.id !== id);
        setTransactions(updatedTransactions);

        Swal.fire({
          title: "Deleted!",
          text: "Protocol stream destroyed successfully.",
          icon: "success",
          background: "#0E0E11",
          color: "#FFFFFF",
          confirmButtonColor: "#f1700e"
        });
      }
    });
  };

  return (
    <div className="w-full">
      {/* 💻 Header - Becomes hidden automatically on small screens */}
      <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-600 border-b border-gray-900/60 bg-[#0a0a0c]">
        <div className="col-span-5">Timeline & Entity</div>
        <div className="col-span-2 text-center">Category</div>
        <div className="col-span-2 text-center">Status</div>
        <div className="col-span-2 text-right">Amount</div>
        <div className="col-span-1 text-right">Actions</div>
      </div>

      <motion.div
        className="flex flex-col md:divide-y md:divide-gray-900/60 p-4 md:p-0 gap-4 md:gap-0"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        style={{ perspective: 1000 }}
      >
        {transactions?.length > 0 ? (
          transactions.map((tx) => {
            const isIncome = tx.type === "income";
            return (
              <motion.div key={tx.id} variants={itemVariants}>
                <InteractiveRow isIncome={isIncome}>
                  {/* Entity Information */}
                  <div className="w-full md:col-span-5 flex items-center gap-4" style={{ transform: "translateZ(15px)" }}>
                    <div className={`relative flex-shrink-0 w-10 h-10 rounded-lg border flex items-center justify-center font-bold text-xs ${isIncome ? "bg-[#10B981]/5 border-[#10B981]/20 text-[#10B981]" : "bg-[#EF4444]/5 border-[#EF4444]/20 text-[#EF4444]"}`}>
                      {isIncome ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-white tracking-tight hover:text-[#f1700e] transition-colors cursor-pointer">
                        <ScrambleText text={tx.title || "External Entity"} />
                      </h4>
                      <span className="text-[10px] font-extrabold uppercase text-gray-600 tracking-wider">
                        {tx.date || "16/04/23"}
                      </span>
                    </div>
                  </div>

                  {/* Wrapper for remaining cells: Forced to take grid spaces natively on desktop */}
                  <div className="flex flex-wrap items-center justify-between w-full md:contents gap-y-3">
                    <div className="md:col-span-2 text-left md:text-center" style={{ transform: "translateZ(10px)" }}>
                      <span className="text-[10px] font-bold uppercase text-[#CC600C] bg-[#CC600C]/5 border border-[#CC600C]/10 px-3 py-1.5 rounded-md tracking-wide">
                        {tx.category}
                      </span>
                    </div>

                    <div className="md:col-span-2 text-left md:text-center" style={{ transform: "translateZ(10px)" }}>
                      <span className="text-[9px] font-extrabold uppercase bg-[#050507] border border-gray-900 px-3.5 py-1.5 rounded-full text-gray-600 tracking-widest">
                        {tx.status || "COMPLETED"}
                      </span>
                    </div>

                    <div className={`md:col-span-2 text-left md:text-right text-base font-black tracking-tight ${isIncome ? "text-[#10B981]" : "text-[#EF4444]"}`} style={{ transform: "translateZ(20px)" }}>
                      {isIncome ? "+" : "-"}৳{tx.amount.toLocaleString()}
                    </div>

                    {/* Actions - Flex stretch on mobile, minimal content on desktop */}
                    <div className="w-full md:w-auto md:col-span-1 flex items-center justify-end gap-2 border-t border-gray-900/60 md:border-none pt-3 md:pt-0" style={{ transform: "translateZ(5px)" }}>
                      <motion.button 
                        whileHover={{ scale: 1.1 }} 
                        whileTap={{ scale: 0.9 }} 
                        className="flex-1 md:flex-none flex items-center justify-center p-2 bg-[#050507] border border-gray-800 rounded-lg text-gray-600 hover:text-white transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.1 }} 
                        whileTap={{ scale: 0.9 }} 
                        onClick={() => handleDelete(tx.id, tx.title)}
                        className="flex-1 md:flex-none flex items-center justify-center p-2 bg-[#050507] border border-gray-800 rounded-lg text-gray-600 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  </div>
                </InteractiveRow>
              </motion.div>
            );
          })
        ) : (
          <div className="text-center py-24 text-gray-700">
            <p className="text-xs font-bold uppercase tracking-widest">No active streams found on this protocol.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}