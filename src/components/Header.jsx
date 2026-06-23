import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { BsSun, BsMoon } from "react-icons/bs";

// We "catch" the props from EduDash so the Header knows what to display and control
export default function Header({ activeNav, setIsMobileOpen, isDarkMode, setIsDarkMode }) {
  return (
    <header className="h-20 flex items-center justify-between px-6 bg-[#FAFAFA]/80 dark:bg-gray-900/80 backdrop-blur-md z-30 border-b border-transparent dark:border-gray-800 transition-colors duration-300">
      
      {/* Left Side: Mobile Menu Button & Page Title */}
      <div className="flex items-center gap-4">
        <button 
          className="lg:hidden p-2 text-gray-500 dark:text-gray-400" 
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-light text-gray-900 dark:text-white">
          {activeNav} {/* This automatically updates when the Sidebar changes! */}
        </h1>
      </div>
      
      {/* Right Side: Search, Theme Toggle, Notifications, Profile */}
      <div className="flex items-center gap-4">
        
        {/* Search Bar (Hidden on small screens) */}
        <div className="hidden md:flex relative items-center">
          <Search className="w-4 h-4 absolute left-3 text-gray-400" />
          <input 
            type="search" 
            placeholder="Search..." 
            className="pl-9 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-48 transition-colors" 
          />
        </div>

        {/* Theme Toggle Button */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)} 
          className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
        >
          {isDarkMode ? <BsSun size={18} /> : <BsMoon size={18} />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-gray-900"></span>
        </button>
        
        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-gray-900 dark:text-white">Shekhar</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              S
            </div>
        </div>

      </div>
    </header>
  );
}