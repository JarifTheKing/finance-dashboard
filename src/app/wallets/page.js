"use client";
import { useState } from "react";
import {
  Wallet,
  Plus,
  X,
  CreditCard,
  Banknote,
  Trash2,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";

export default function WalletsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. Interactive Wallets State
  const [wallets, setWallets] = useState([
    {
      id: 1,
      name: "Main Savings",
      type: "Bank Account",
      balance: 14500.0,
      color: "from-[#CC600C] to-orange-400",
      number: "**** 4412",
    },
    {
      id: 2,
      name: "Daily Crypto",
      type: "Digital Wallet",
      balance: 2350.5,
      color: "from-indigo-600 to-purple-600",
      number: "0x7F...4aB2",
    },
    {
      id: 3,
      name: "Emergency Cash",
      type: "Physical",
      balance: 850.0,
      color: "from-emerald-600 to-teal-500",
      number: "N/A",
    },
  ]);

  const [newWallet, setNewWallet] = useState({
    name: "",
    type: "Bank Account",
    balance: "",
    color: "from-[#CC600C] to-orange-400",
    number: "",
  });

  const totalBalance = wallets.reduce((acc, wallet) => acc + wallet.balance, 0);

  // 2. SweetAlert2 Delete Handling
  const handleDelete = (id, name) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Do you want to remove the "${name}" wallet?`,
      icon: "warning",
      showCancelButton: true,
      background: "#0a0f1d",
      color: "#fff",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#374151",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setWallets(wallets.filter((wallet) => wallet.id !== id));
        Swal.fire({
          title: "Removed!",
          text: "Wallet has been deleted.",
          icon: "success",
          background: "#0a0f1d",
          color: "#fff",
          confirmButtonColor: "#CC600C",
        });
      }
    });
  };

  // 3. Form Submit Logic
  const handleAddWallet = (e) => {
    e.preventDefault();
    if (!newWallet.name || !newWallet.balance) return;

    setWallets([
      ...wallets,
      {
        id: Date.now(),
        ...newWallet,
        balance: parseFloat(newWallet.balance),
      },
    ]);

    setIsModalOpen(false);
    setNewWallet({
      name: "",
      type: "Bank Account",
      balance: "",
      color: "from-[#CC600C] to-orange-400",
      number: "",
    });

    Swal.fire({
      title: "Success!",
      text: "New wallet linked successfully.",
      icon: "success",
      background: "#0a0f1d",
      color: "#fff",
      confirmButtonColor: "#10b981",
    });
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            My Wallets
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage your connected accounts and payment methods.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          style={{ backgroundColor: "#CC600C" }}
          className="w-full sm:w-auto px-4 py-2.5 text-white text-sm font-medium rounded-xl hover:brightness-110 active:scale-95 transition-all duration-200 flex items-center gap-1.5 justify-center"
        >
          <Plus className="w-4 h-4" /> Link New Wallet
        </button>
      </div>

      {/* Big Balance Card */}
      <div className="bg-[#0a0f1d] p-6 rounded-2xl border border-gray-800/40 shadow-xl shadow-black/10">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-emerald-600/10 rounded-2xl border border-emerald-500/20">
            <span className="text-2xl font-bold text-emerald-500">৳</span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              Total Combined Balance
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-0.5">
              ৳
              {totalBalance.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </h2>
          </div>
        </div>
      </div>

      {/* Grid of Credit Cards / Wallets */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {wallets.map((wallet) => (
            <motion.div
              key={wallet.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className={`relative bg-gradient-to-br ${wallet.color} p-6 rounded-3xl border border-white/10 shadow-2xl overflow-hidden group`}
            >
              {/* Card Glare effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />

              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs uppercase font-bold text-white/60 tracking-wider">
                    {wallet.type}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                    {wallet.name}
                  </h3>
                </div>

                {wallet.type === "Bank Account" && (
                  <CreditCard className="w-6 h-6 text-white/70" />
                )}
                {wallet.type === "Digital Wallet" && (
                  <Wallet className="w-6 h-6 text-white/70" />
                )}
                {wallet.type === "Physical" && (
                  <Banknote className="w-6 h-6 text-white/70" />
                )}
              </div>

              <div className="mt-10 sm:mt-12">
                <p className="text-xs text-white/50">Current Balance</p>
                <div className="flex justify-between items-baseline gap-2">
                  <h4 className="text-xl sm:text-2xl font-bold text-white truncate">
                    ৳
                    {wallet.balance.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </h4>
                  <span className="text-white/70 font-mono text-sm shrink-0">
                    {wallet.number}
                  </span>
                </div>
              </div>

              {/* Trash Hover Action */}
              <button
                onClick={() => handleDelete(wallet.id, wallet.name)}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-red-500 rounded-xl text-white md:opacity-0 md:group-hover:opacity-100 transition-all active:scale-95 duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Modal for Linking Wallet */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0a0f1d] p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-800/40 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">
                  Link New Wallet
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddWallet} className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Wallet Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Business Account"
                    value={newWallet.name}
                    onChange={(e) =>
                      setNewWallet({ ...newWallet, name: e.target.value })
                    }
                    className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:outline-none focus:border-[#CC600C] transition-colors duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Account Type
                  </label>
                  <select
                    value={newWallet.type}
                    onChange={(e) =>
                      setNewWallet({ ...newWallet, type: e.target.value })
                    }
                    className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:outline-none focus:border-[#CC600C] cursor-pointer transition-colors duration-200"
                  >
                    <option value="Bank Account" className="bg-[#0a0f1d]">
                      Bank Account
                    </option>
                    <option value="Digital Wallet" className="bg-[#0a0f1d]">
                      Digital Wallet
                    </option>
                    <option value="Physical" className="bg-[#0a0f1d]">
                      Physical Cash
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Initial Balance (৳)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g., 500.00"
                    value={newWallet.balance}
                    onChange={(e) =>
                      setNewWallet({ ...newWallet, balance: e.target.value })
                    }
                    className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:outline-none focus:border-[#CC600C] transition-colors duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Card Art Style
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { name: "Brand", class: "from-[#CC600C] to-orange-400" },
                      {
                        name: "Indigo",
                        class: "from-indigo-600 to-purple-600",
                      },
                      {
                        name: "Emerald",
                        class: "from-emerald-600 to-teal-500",
                      },
                    ].map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() =>
                          setNewWallet({ ...newWallet, color: color.class })
                        }
                        className={`h-10 w-full rounded-lg bg-gradient-to-br ${color.class} transition-all duration-200 ${
                          newWallet.color === color.class
                            ? "ring-2 ring-white ring-offset-4 ring-offset-[#0a0f1d]"
                            : "opacity-70 hover:opacity-100"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    style={{ backgroundColor: "#CC600C" }}
                    className="w-full py-3 text-white font-semibold rounded-xl hover:brightness-110 transition active:scale-95 flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-5 h-5" /> Connect Securely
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
