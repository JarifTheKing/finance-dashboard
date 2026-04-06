"use client";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useStore } from "@/store/useStore";
import { Search, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FilterBar() {
  const { filters, setFilters } = useStore();
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);

  // Added state to hold position data for the floating portal dropdowns
  const [categoryRect, setCategoryRect] = useState(null);
  const [typeRect, setTypeRect] = useState(null);

  const categoryRef = useRef(null);
  const typeRef = useRef(null);

  // Track if we are on the client side (portals need access to the DOM)
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Recalculate dropdown positions on click
  const handleCategoryToggle = () => {
    if (!categoryOpen && categoryRef.current) {
      setCategoryRect(categoryRef.current.getBoundingClientRect());
    }
    setCategoryOpen(!categoryOpen);
    setTypeOpen(false);
  };

  const handleTypeToggle = () => {
    if (!typeOpen && typeRef.current) {
      setTypeRect(typeRef.current.getBoundingClientRect());
    }
    setTypeOpen(!typeOpen);
    setCategoryOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (categoryRef.current && !categoryRef.current.contains(event.target))
        setCategoryOpen(false);
      if (typeRef.current && !typeRef.current.contains(event.target))
        setTypeOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    
    // Also close on scroll to avoid alignment floating issues
    window.addEventListener("scroll", () => {
      setCategoryOpen(false);
      setTypeOpen(false);
    });

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", () => {
        setCategoryOpen(false);
        setTypeOpen(false);
      });
    };
  }, []);

  const categories = [
    { label: "All Categories", value: "all" },
    { label: "Food", value: "Food" },
    { label: "Salary", value: "Salary" },
    { label: "Freelance", value: "Freelance" },
  ];

  const types = [
    { label: "All Types", value: "all" },
    { label: "Income", value: "income" },
    { label: "Expense", value: "expense" },
  ];

  const dropdownVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 500, damping: 28 },
    },
    exit: {
      opacity: 0,
      y: 8,
      scale: 0.96,
      transition: { duration: 0.12 },
    },
  };

  return (
    <div className="relative z-50 flex flex-col md:flex-row justify-between gap-4 bg-transparent mb-4">
      {/* 🔍 Search Input */}
      <div className="relative w-full md:w-80">
        <Search className="w-4 h-4 text-orange-600 absolute left-4 top-1/2 -translate-y-1/2" />
        <motion.input
          whileFocus={{ scale: 1.01 }}
          type="text"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
          className="w-full pl-11 pr-4 py-3.5 bg-[#0E0E11] border border-gray-900 text-white text-sm rounded-xl outline-none focus:border-orange-700 transition-all duration-200"
        />
      </div>

      {/* 🎛️ Select Dropdowns Wrapper */}
      <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
        {/* --- Custom Category Dropdown Trigger --- */}
        <div className="relative flex-1 sm:min-w-[165px]" ref={categoryRef}>
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={handleCategoryToggle}
            className={`w-full bg-[#0E0E11] border text-white text-sm p-3.5 rounded-xl flex items-center justify-between cursor-pointer transition-all duration-200 outline-none ${
              categoryOpen
                ? "border-[#f1700e] ring-1 ring-[#f1700e]/20"
                : "border-gray-900"
            }`}
          >
            <span className="font-bold text-[11px] uppercase tracking-wider">
              {categories.find((c) => c.value === filters.category)?.label || "All Categories"}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-gray-600 transition-transform duration-300 ${categoryOpen ? "rotate-180" : ""}`}
            />
          </motion.button>
        </div>

        {/* --- Custom Type Dropdown Trigger --- */}
        <div className="relative flex-1 sm:min-w-[150px]" ref={typeRef}>
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={handleTypeToggle}
            className={`w-full bg-[#0E0E11] border text-white text-sm p-3.5 rounded-xl flex items-center justify-between cursor-pointer transition-all duration-200 outline-none ${
              typeOpen
                ? "border-[#f1700e] ring-1 ring-[#f1700e]/20"
                : "border-gray-900"
            }`}
          >
            <span className="font-bold text-[11px] uppercase tracking-wider">
              {types.find((t) => t.value === filters.type)?.label || "All Types"}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-gray-600 transition-transform duration-300 ${typeOpen ? "rotate-180" : ""}`}
            />
          </motion.button>
        </div>
      </div>

      {/* 🚀 CRITICAL FIX: Portals break out of the local stacking context 🚀 */}
      {mounted && createPortal(
        <>
          {/* Category Dropdown Floating List */}
          <AnimatePresence>
            {categoryOpen && categoryRect && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{
                  position: "absolute",
                  top: categoryRect.bottom + window.scrollY + 6,
                  left: categoryRect.left + window.scrollX,
                  width: categoryRect.width,
                }}
                className="bg-[#0E0E11] border border-gray-800 rounded-xl shadow-2xl z-[9999] overflow-hidden origin-top"
              >
                {categories.map((item) => (
                  <div
                    key={item.value}
                    onClick={() => {
                      setFilters({ category: item.value });
                      setCategoryOpen(false);
                    }}
                    className={`px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                      filters.category === item.value
                        ? "bg-[#f1700e] text-white"
                        : "text-gray-500 hover:bg-[#15151a] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Type Dropdown Floating List */}
          <AnimatePresence>
            {typeOpen && typeRect && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{
                  position: "absolute",
                  top: typeRect.bottom + window.scrollY + 6,
                  left: typeRect.left + window.scrollX,
                  width: typeRect.width,
                }}
                className="bg-[#0E0E11] border border-gray-800 rounded-xl shadow-2xl z-[9999] overflow-hidden origin-top"
              >
                {types.map((item) => (
                  <div
                    key={item.value}
                    onClick={() => {
                      setFilters({ type: item.value });
                      setTypeOpen(false);
                    }}
                    className={`px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                      filters.type === item.value
                        ? "bg-[#f1700e] text-white"
                        : "text-gray-500 hover:bg-[#15151a] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </>,
        document.body
      )}
    </div>
  );
}