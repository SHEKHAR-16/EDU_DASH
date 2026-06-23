import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Dashboard from './Dashboard';
import Profileform from './Profileform'; 
import { dashboardData } from './data'; 
import StudentList from './StudentList';

export default function EduDash() {
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const currentData = dashboardData[activeNav];

  return (
    <div className="flex h-screen bg-[#FAFAFA] dark:bg-gray-900 font-sans transition-colors duration-300">
      
      {isMobileOpen && <div className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden" onClick={() => setIsMobileOpen(false)} />}

      <Sidebar 
        activeNav={activeNav} 
        setActiveNav={setActiveNav} 
        isMobileOpen={isMobileOpen} 
        setIsMobileOpen={setIsMobileOpen} 
      />

      <main className="flex-1 flex flex-col w-full overflow-hidden">
        
        <Header 
          activeNav={activeNav} 
          setIsMobileOpen={setIsMobileOpen} 
          isDarkMode={isDarkMode} 
          setIsDarkMode={setIsDarkMode} 
        />

        {/* Here is the magic routing! 
          IF the user clicks "Profile", show the Profileform.
          ELSE IF the user clicks "Students", show the StudentList.
          ELSE, show the normal DashboardContent.
        */}
        {activeNav === 'Profile' ? (
          <div className="flex-1 overflow-y-auto p-6">
            <Profileform />
          </div>
        ) : activeNav === 'Students' ? (
          <div className="flex-1 overflow-y-auto p-6">
            <StudentList />
          </div>
        ) : (
          <Dashboard
            activeData={currentData}
            isDarkMode={isDarkMode}
          />
        )}
        
      </main>
    </div>
  );
}