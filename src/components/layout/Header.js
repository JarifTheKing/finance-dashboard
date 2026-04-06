"use client";
import { Search, Bell, ChevronDown, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="h-19 border-b border-gray-800/40 bg-[#070b19]/80 backdrop-blur-md flex items-center justify-between px-4 md:px-6 sticky top-0 z-40 w-full box-border">
      {/* Left side: Menu Button + Title */}
      <div className="flex items-center gap-3 h-full">
        {/* Trigger button sits neatly inside the header on mobile/tablet */}
        <button
          onClick={() => window.dispatchEvent(new Event("toggle-sidebar"))}
          className="lg:hidden p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
        >
          <Menu className="h-6 w-6" />
        </button>

        <h2 className="text-base md:text-lg font-semibold text-white truncate">
          Dashboard
        </h2>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-3 md:gap-6 h-full">
        {/* Mini Search - Hides on mobile to prevent squishing */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 bg-gray-900/50 border border-gray-800/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all text-white w-40 md:w-64"
          />
        </div>

        {/* Notification bell */}
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors flex items-center justify-center">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-rose-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 cursor-pointer group h-full">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-white group-hover:text-brand transition-colors">
              Admin User
            </p>
            {/* Swapped text-blue-500 to text-brand */}
            <p className="text-[10px] text-brand font-semibold tracking-wide">
              OVERVIEW
            </p>
          </div>
          {/* Swapped gradient from blue-600 to brand */}
          <div className="h-8 w-8 md:h-9 md:w-9 rounded-full bg-gradient-to-tr from-brand to-orange-400 flex items-center justify-center font-bold text-white text-sm border border-gray-800">
            A
          </div>
          <ChevronDown className="h-4 w-4 text-gray-500 group-hover:text-white transition-colors hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
