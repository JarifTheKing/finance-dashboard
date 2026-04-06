"use client";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import {
  TrendingUp,
  TrendingDown,
  Plus,
  X,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Globe,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";

export default function InvestmentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. Mock Investments Data
  const [assets, setAssets] = useState([
    {
      id: 1,
      symbol: "AAPL",
      name: "Apple Inc.",
      invested: 1200.0,
      current: 1450.5,
      type: "Stock",
    },
    {
      id: 2,
      symbol: "BTC",
      name: "Bitcoin",
      invested: 3000.0,
      current: 4200.0,
      type: "Crypto",
    },
    {
      id: 3,
      symbol: "VOO",
      name: "S&P 500 ETF",
      invested: 5000.0,
      current: 4850.0,
      type: "ETF",
    },
  ]);

  const [newAsset, setNewAsset] = useState({
    symbol: "",
    name: "",
    invested: "",
    current: "",
    type: "Stock",
  });

  // Calculate overall metrics
  const totalInvested = assets.reduce((acc, item) => acc + item.invested, 0);
  const totalCurrent = assets.reduce((acc, item) => acc + item.current, 0);
  const totalProfit = totalCurrent - totalInvested;
  const profitPercentage = ((totalProfit / totalInvested) * 100).toFixed(1);

  // 2. Form Submit Logic
  const handleAddAsset = (e) => {
    e.preventDefault();
    if (!newAsset.symbol || !newAsset.invested || !newAsset.current) return;

    setAssets([
      ...assets,
      {
        id: Date.now(),
        ...newAsset,
        invested: parseFloat(newAsset.invested),
        current: parseFloat(newAsset.current),
      },
    ]);

    setIsModalOpen(false);
    setNewAsset({
      symbol: "",
      name: "",
      invested: "",
      current: "",
      type: "Stock",
    });

    Swal.fire({
      title: "Portfolio Updated!",
      text: "Asset added successfully.",
      icon: "success",
      background: "#0a0f1d",
      color: "#fff",
      confirmButtonColor: "#F1700E",
    });
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Investments
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Track your portfolio performance and asset growth.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-brand to-orange-500 text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-brand/20 active:scale-95 transition-all duration-200 flex items-center gap-1.5 justify-center"
        >
          <Plus className="w-4 h-4" /> Add Asset
        </button>
      </div>

      {/* Hero Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Card 1: Total Portfolio Value */}
        <div className="bg-[#0a0f1d] p-5 sm:p-6 rounded-2xl border border-gray-800/40 shadow-xl shadow-black/10">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Portfolio Value
          </p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              $
              {totalCurrent.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </h3>
            <span
              className={`text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1 shrink-0 ${
                totalProfit >= 0
                  ? "bg-emerald-500/10 text-emerald-500"
                  : "bg-red-500/10 text-red-500"
              }`}
            >
              {totalProfit >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {profitPercentage}%
            </span>
          </div>
        </div>

        {/* Card 2: Total Invested */}
        <div className="bg-[#0a0f1d] p-5 sm:p-6 rounded-2xl border border-gray-800/40 shadow-xl shadow-black/10">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Total Invested
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            $
            {totalInvested.toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}
          </h3>
        </div>

        {/* Card 3: Net Profit */}
        <div className="bg-[#0a0f1d] p-5 sm:p-6 rounded-2xl border border-gray-800/40 shadow-xl shadow-black/10 sm:col-span-2 md:col-span-1">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Net Return
          </p>
          <h3
            className={`text-2xl sm:text-3xl font-bold mt-1 ${
              totalProfit >= 0 ? "text-emerald-500" : "text-red-500"
            }`}
          >
            {totalProfit >= 0 ? "+" : "-"}$
            {Math.abs(totalProfit).toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}
          </h3>
        </div>
      </div>

      {/* Asset Allocation Table */}
      <div className="bg-[#0a0f1d] p-4 sm:p-6 rounded-2xl border border-gray-800/40 shadow-xl shadow-black/10">
        <h2 className="text-lg font-semibold text-white mb-4">My Assets</h2>

        <div className="w-full overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm text-gray-400 min-w-[600px]">
            <thead className="text-xs uppercase text-gray-500 bg-[#070b19]">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">Asset</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 text-right">Invested</th>
                <th className="px-4 py-3 text-right">Current Value</th>
                <th className="px-4 py-3 text-right rounded-r-lg">Return</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {assets.map((asset) => {
                  const profit = asset.current - asset.invested;
                  const isPositive = profit >= 0;
                  const percent = ((profit / asset.invested) * 100).toFixed(1);

                  return (
                    <motion.tr
                      key={asset.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border-t border-gray-800/40 hover:bg-white/[0.02] transition-colors duration-150"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2.5 rounded-xl shrink-0 ${
                              asset.type === "Crypto"
                                ? "bg-amber-500/10 text-amber-500"
                                : asset.type === "Stock"
                                  ? "bg-blue-500/10 text-blue-500"
                                  : "bg-purple-500/10 text-purple-500"
                            }`}
                          >
                            {asset.type === "Crypto" ? (
                              <Globe className="w-4 h-4" />
                            ) : (
                              <DollarSign className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <p className="text-white font-medium">
                              {asset.symbol}
                            </p>
                            <p className="text-xs text-gray-500 truncate max-w-[120px]">
                              {asset.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-gray-300 bg-gray-800/30 px-2 py-0.5 rounded-md text-xs font-medium">
                          {asset.type}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right text-white font-mono font-medium">
                        ${asset.invested.toFixed(2)}
                      </td>
                      <td className="px-4 py-4 text-right text-white font-mono font-medium">
                        ${asset.current.toFixed(2)}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span
                          className={`inline-flex items-center gap-1 font-semibold font-mono ${
                            isPositive ? "text-emerald-500" : "text-red-500"
                          }`}
                        >
                          {isPositive ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          {isPositive ? "+" : ""}
                          {percent}%
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for adding investments */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0a0f1d] p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-800/40 max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Add New Asset</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddAsset} className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Symbol (e.g., TSLA, ETH)
                  </label>
                  <input
                    type="text"
                    placeholder="AAPL"
                    value={newAsset.symbol}
                    onChange={(e) =>
                      setNewAsset({
                        ...newAsset,
                        symbol: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:border-brand focus:outline-none uppercase transition-colors duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Asset Name
                  </label>
                  <input
                    type="text"
                    placeholder="Apple Inc."
                    value={newAsset.name}
                    onChange={(e) =>
                      setNewAsset({ ...newAsset, name: e.target.value })
                    }
                    className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:border-brand focus:outline-none transition-colors duration-200"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                      Invested ($)
                    </label>
                    <input
                      type="number"
                      placeholder="1000"
                      value={newAsset.invested}
                      onChange={(e) =>
                        setNewAsset({ ...newAsset, invested: e.target.value })
                      }
                      className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:border-brand focus:outline-none transition-colors duration-200"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                      Current ($)
                    </label>
                    <input
                      type="number"
                      placeholder="1200"
                      value={newAsset.current}
                      onChange={(e) =>
                        setNewAsset({ ...newAsset, current: e.target.value })
                      }
                      className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:border-brand focus:outline-none transition-colors duration-200"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Asset Type
                  </label>
                  <div className="relative">
                    <select
                      value={newAsset.type}
                      onChange={(e) =>
                        setNewAsset({ ...newAsset, type: e.target.value })
                      }
                      className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:border-brand focus:outline-none cursor-pointer transition-colors duration-200"
                    >
                      <option value="Stock" className="bg-[#0a0f1d]">
                        Stock
                      </option>
                      <option value="Crypto" className="bg-[#0a0f1d]">
                        Crypto
                      </option>
                      <option value="ETF" className="bg-[#0a0f1d]">
                        ETF
                      </option>
                    </select>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-brand to-orange-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-brand/20 transition active:scale-95"
                  >
                    Track Asset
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
