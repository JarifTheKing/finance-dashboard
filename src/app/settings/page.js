"use client";
import { useState } from "react";
import { User, Lock, Bell, Globe, Save } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);

  // Tabs structure
  const tabs = [
    { id: "profile", name: "Profile", icon: User },
    { id: "security", name: "Security", icon: Lock },
    { id: "notifications", name: "Notifications", icon: Bell },
  ];

  // 1. Mock State for Inputs
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    currency: "BDT",
  });

  // Interactive state for notifications
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    budget: true,
  });

  const toggleNotification = (key) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // 2. Save Simulation with SweetAlert2
  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);

    // Simulate an API call
    setTimeout(() => {
      setIsSaving(false);
      Swal.fire({
        title: "Settings Saved!",
        text: "Your preferences have been updated successfully.",
        icon: "success",
        background: "#0a0f1d",
        color: "#fff",
        confirmButtonColor: "#CC600C",
      });
    }, 1000);
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Settings
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Customize your dashboard experience and account security.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Sidebar Navigation */}
        <div className="xl:col-span-1 flex flex-row xl:flex-col gap-2 overflow-x-auto pb-2 xl:pb-0 custom-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 xl:flex-none flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border whitespace-nowrap ${
                  isActive
                    ? "bg-[#CC600C]/10 border-[#CC600C]/20 text-[#CC600C] shadow-lg shadow-[#CC600C]/5"
                    : "text-gray-500 hover:text-white hover:bg-white/[0.02] border-transparent"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Right Content Area */}
        <div className="xl:col-span-3 bg-[#0a0f1d] p-5 sm:p-6 rounded-2xl border border-gray-800/40 shadow-xl shadow-black/10">
          <AnimatePresence mode="wait">
            {/* --- Profile Tab --- */}
            {activeTab === "profile" && (
              <motion.form
                key="profile"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSave}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Profile Details
                  </h3>
                  <p className="text-sm text-gray-500">
                    Update your account information.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:outline-none focus:border-[#CC600C] transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                      }
                      className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:outline-none focus:border-[#CC600C] transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                    Default Currency
                  </label>
                  <div className="flex items-center gap-2 max-w-sm">
                    <Globe className="w-4 h-4 text-gray-500 shrink-0" />
                    <select
                      value={profile.currency}
                      onChange={(e) =>
                        setProfile({ ...profile, currency: e.target.value })
                      }
                      className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:outline-none focus:border-[#CC600C] cursor-pointer transition-colors duration-200"
                    >
                      <option value="USD" className="bg-[#0a0f1d]">
                        USD ($)
                      </option>
                      <option value="EUR" className="bg-[#0a0f1d]">
                        EUR (€)
                      </option>
                      <option value="GBP" className="bg-[#0a0f1d]">
                        GBP (£)
                      </option>
                      <option value="BDT" className="bg-[#0a0f1d]">
                        BDT (৳)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800/40">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="bg-[#CC600C] flex items-center gap-2 px-5 py-2.5 text-white text-sm font-medium rounded-lg hover:brightness-110 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSaving ? (
                      <>Saving...</>
                    ) : (
                      <>
                        <Save className="w-4 h-4" /> Save Changes
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}

            {/* --- Security Tab --- */}
            {activeTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">Security</h3>
                  <p className="text-sm text-gray-500">
                    Manage your password and authentication.
                  </p>
                </div>

                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:outline-none focus:border-[#CC600C] transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full p-2.5 bg-[#070b19] border border-gray-800/40 text-white rounded-lg focus:outline-none focus:border-[#CC600C] transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800/40">
                  <button className="bg-[#CC600C] flex items-center gap-2 px-5 py-2.5 text-white text-sm font-medium rounded-lg hover:brightness-110 active:scale-95 transition-all">
                    Update Password
                  </button>
                </div>
              </motion.div>
            )}

            {/* --- Notifications Tab --- */}
            {activeTab === "notifications" && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Notifications
                  </h3>
                  <p className="text-sm text-gray-500">
                    Control when and how you are notified.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Email Notifications Toggle */}
                  <div className="flex justify-between items-center p-4 bg-[#070b19] rounded-xl border border-gray-800/40">
                    <div>
                      <p className="text-sm font-medium text-white">
                        Email Notifications
                      </p>
                      <p className="text-xs text-gray-500">
                        Receive weekly summaries and account alerts.
                      </p>
                    </div>
                    <div
                      onClick={() => toggleNotification("email")}
                      className={`w-11 h-6 rounded-full flex items-center px-0.5 cursor-pointer transition-colors duration-200 ease-in-out ${
                        notificationSettings.email
                          ? "justify-end bg-[#CC600C]"
                          : "justify-start bg-gray-700"
                      }`}
                    >
                      <motion.div
                        layout
                        className="w-4 h-4 bg-white rounded-full shadow-md"
                      />
                    </div>
                  </div>

                  {/* Over-budget Alerts Toggle */}
                  <div className="flex justify-between items-center p-4 bg-[#070b19] rounded-xl border border-gray-800/40">
                    <div>
                      <p className="text-sm font-medium text-white">
                        Over-budget Alerts
                      </p>
                      <p className="text-xs text-gray-500">
                        Get notified instantly when spending exceeds limits.
                      </p>
                    </div>
                    <div
                      onClick={() => toggleNotification("budget")}
                      className={`w-11 h-6 rounded-full flex items-center px-0.5 cursor-pointer transition-colors duration-200 ease-in-out ${
                        notificationSettings.budget
                          ? "justify-end bg-[#CC600C]"
                          : "justify-start bg-gray-700"
                      }`}
                    >
                      <motion.div
                        layout
                        className="w-4 h-4 bg-white rounded-full shadow-md"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
