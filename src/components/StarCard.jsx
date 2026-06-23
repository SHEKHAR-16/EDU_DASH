import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StarCard({ label, value, trend, isPos, desc }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {label}
      </p>
      
      <div className="mt-4 flex items-baseline gap-4">
        <h3 className="text-3xl font-light text-gray-900 dark:text-white">
          {value}
        </h3>
        
        <span className={`flex items-center text-sm font-medium ${isPos ? 'text-gray-900 dark:text-gray-300' : 'text-gray-500 dark:text-gray-400'}`}>
          {isPos ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
          {trend}
        </span>
      </div>
      
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
        {desc}
      </p>
    </div>
  );
}