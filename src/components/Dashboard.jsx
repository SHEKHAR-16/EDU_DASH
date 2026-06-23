import React from 'react';
import { AlertCircle } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Tooltip, YAxis, XAxis } from 'recharts';
import StarCard from './StarCard';

// We catch 'activeData' and 'isDarkMode' from the main dashboard
export default function Dashboard({ activeData, isDarkMode }) {
  
  // If we click a button (like 'Staff') that doesn't have data yet, show this message!
  if (!activeData) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <p className="text-gray-500 dark:text-gray-400">Data for this section is coming soon!</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 pb-10">
      
      {/* 1. The KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 mt-6">
        {activeData.stats.map((stat, i) => (
          <StarCard key={i} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* 2. The Chart */}
        <div className="xl:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-base font-medium text-gray-900 dark:text-white">{activeData.chartTitle}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{activeData.chartDesc}</p>
            </div>
          </div>
          
          <div className="h-64 w-full min-h-[250px]"> 
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activeData.chart}>
                <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                {/* Added XAxis so we can see the labels at the bottom! */}
                <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12}} dy={10} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: isDarkMode ? '1px solid #374151' : '1px solid #e5e7eb', 
                    backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                    color: isDarkMode ? '#f9fafb' : '#111827',
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke={isDarkMode ? '#60a5fa' : '#111827'} 
                  strokeWidth={3} 
                  dot={false} 
                  activeDot={{ r: 6, fill: isDarkMode ? '#60a5fa' : '#111827', stroke: isDarkMode ? '#1f2937' : '#fff', strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. The Alerts/List */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col transition-colors">
          <h3 className="text-base font-medium text-gray-900 dark:text-white flex items-center mb-6">
            <AlertCircle className="w-4 h-4 mr-2" /> {activeData.listTitle}
          </h3>
          <div className="space-y-5 flex-1">
            {activeData.alerts.map((item) => (
              <div key={item.id} className="flex flex-col pb-5 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.name}</p>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${item.reqAction ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-800/50' : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                    {item.reqAction ? 'Action Required' : 'Reviewing'}
                  </span>
                </div>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">{item.course}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{item.issue}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}