import React from 'react';
import { Layout, Users, GraduationCap, BookOpen, Settings, UserCircle, X } from 'lucide-react';

// We moved this list here because the Sidebar is the only thing that uses it!
const navItems = [
  { name: 'Dashboard', icon: Layout },
  { name: 'Students', icon: GraduationCap },
  { name: 'Staff', icon: Users },
  { name: 'Profile', icon: UserCircle },
  { name: 'Curriculum', icon: BookOpen },
  { name: 'Settings', icon: Settings },
];

// Look at the parentheses below: We are "catching" the props passed from EduDash
export default function Sidebar({ activeNav, setActiveNav, isMobileOpen, setIsMobileOpen }) {
  return (
    <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#FAFAFA] dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-transform duration-300 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      
      {/* Branding Logo Area */}
      <div className="h-20 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-900 dark:bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm transition-colors">E.</div>
          <span className="font-semibold text-gray-900 dark:text-white">EduDash</span>
        </div>
        
        {/* Mobile Close Button */}
        <button className="lg:hidden p-2 text-gray-500 dark:text-gray-400" onClick={() => setIsMobileOpen(false)}>
          <X className="w-5 h-5" />
        </button>
      </div>
        
      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-1 mt-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            // When clicked, it updates the active tab AND closes the mobile menu
            onClick={() => { setActiveNav(item.name); setIsMobileOpen(false); }}
            className={`w-full flex items-center px-4 py-2.5 rounded-xl text-sm transition-all ${
              activeNav === item.name 
              ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-200 dark:border-gray-700 font-medium' 
              : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <item.icon className={`w-4 h-4 mr-3 ${activeNav === item.name ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}`} />
            {item.name}
          </button>
        ))}
      </nav>
    </aside>
  );
}