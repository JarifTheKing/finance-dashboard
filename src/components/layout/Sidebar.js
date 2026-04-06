"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  ArrowLeftRight,
  BarChart2,
  PiggyBank,
  Wallet,
  TrendingUp,
  Settings,
  LogOut,
  X,
  Users,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  // Mobile-only state to open the drawer
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    // Mobile toggle listener
    const handleToggle = () => setIsMobileOpen((prev) => !prev);
    window.addEventListener("toggle-sidebar", handleToggle);

    return () => {
      window.removeEventListener("toggle-sidebar", handleToggle);
    };
  }, []);

  // Main navigation links (Settings is placed manually at the bottom)
  const navLinks = [
    { name: "Dashboard", href: "/", icon: LayoutGrid },
    { name: "Transactions", href: "/transactions", icon: ArrowLeftRight },
    { name: "Analytics", href: "/analytics", icon: BarChart2 },
    { name: "Budgets", href: "/budgets", icon: PiggyBank },
    { name: "Wallets", href: "/wallets", icon: Wallet },
    { name: "Team", href: "/team", icon: Users },
    { name: "Investments", href: "/investments", icon: TrendingUp },
  ];

  return (
    <>
      {/* 📱 Mobile Overlay Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* 💻 Sidebar Container (Uses 'group' to handle hover state for children) */}
      <aside
        className={`
          h-screen bg-[#0a0f1d] border-r border-gray-800/40 flex flex-col justify-between fixed lg:sticky left-0 top-0 z-50 font-sans transition-all duration-300 ease-in-out
          
          /* Mobile styles: Hidden by default, slides in when isMobileOpen is true */
          w-[250px] ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} 
          
          /* Desktop styles: Always width 75px, grows to 250px on hover */
          lg:translate-x-0 lg:w-[75px] lg:hover:w-[250px] group
        `}
      >
        {/* Top Section: Brand Logo */}
        <div className="p-5 border-b border-gray-800/40 flex items-center justify-center lg:group-hover:justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-8 w-8 min-w-8 rounded-lg bg-gradient-to-tr from-orange-400 to-brand flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-brand/20">
              F
            </div>
            {/* Text is hidden on desktop by default, appears on hover */}
            <div className="flex flex-col transition-all duration-200 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:hidden lg:group-hover:flex">
              <span className="text-sm font-bold text-white tracking-wider truncate">
                FINANCE PRO
              </span>
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide truncate">
                Personal Tracker
              </span>
            </div>
          </div>

          {/* Mobile Close Icon (Hidden on Desktop) */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="p-1.5 text-gray-400 hover:text-orange-400 transition-colors block lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Middle Section: Nav Links */}
        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto mt-4 custom-scrollbar">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative
                  ${
                    isActive
                      ? "bg-gradient-to-r from-brand/10 to-transparent text-brand"
                      : "text-gray-400 hover:text-white hover:bg-white/[0.02]"
                  } 
                  justify-start lg:justify-center lg:group-hover:justify-start lg:px-0 lg:group-hover:px-3.5`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-brand rounded-r-full" />
                )}

                <Icon
                  className={`h-4.5 w-4.5 min-w-4.5 transition-colors duration-200 ${
                    isActive ? "text-brand" : "text-gray-500 hover:text-brand"
                  }`}
                />

                <span className="transition-all duration-200 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:hidden lg:group-hover:inline">
                  {link.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section: Settings & Logout */}
        <div className="p-3 border-t border-orange-500/40 space-y-1">
          {/* Settings Link */}
          <Link
            href="/settings"
            onClick={() => setIsMobileOpen(false)}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative
              ${
                pathname === "/settings"
                  ? "bg-gradient-to-r from-brand/10 to-transparent text-brand"
                  : "text-gray-400 hover:text-white hover:bg-white/[0.02]"
              } 
              justify-start lg:justify-center lg:group-hover:justify-start lg:px-0 lg:group-hover:px-3.5`}
          >
            <Settings className="h-4.5 w-4.5 min-w-4.5 text-gray-500 hover:text-brand transition-colors" />
            <span className="transition-all duration-200 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:hidden lg:group-hover:inline">
              Settings
            </span>
          </Link>

          {/* Logout Button */}
          <button
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:text-orange-500 hover:bg-rose-500/5 transition-all duration-200 group/btn justify-start lg:justify-center lg:group-hover:justify-start lg:px-0 lg:group-hover:px-3.5`}
          >
            <LogOut className="h-4.5 w-4.5 min-w-4.5 text-gray-500 group-hover/btn:text-rose-500 transition-colors" />
            <span className="transition-all duration-200 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:hidden lg:group-hover:inline">
              Logout
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
