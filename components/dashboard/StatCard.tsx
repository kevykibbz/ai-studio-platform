"use client";

import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    trend: 'up' | 'down';
  };
  icon: React.ReactNode;
  iconColor?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  change, 
  icon, 
  iconColor = 'indigo' 
}) => {
  const colorMap = {
    indigo: 'bg-indigo-600/20 text-indigo-400',
    purple: 'bg-purple-600/20 text-purple-400',
    emerald: 'bg-emerald-600/20 text-emerald-400',
    cyan: 'bg-cyan-600/20 text-cyan-400',
  };

  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-linear-to-br from-indigo-600/10 to-purple-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-indigo-500/50 transition-all">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-slate-400 mb-2">{title}</p>
            <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
            {change && (
              <div className="flex items-center gap-1">
                <span className={`text-sm font-medium ${
                  change.trend === 'up' ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {change.trend === 'up' ? '↑' : '↓'} {Math.abs(change.value)}%
                </span>
                <span className="text-xs text-slate-500">vs last month</span>
              </div>
            )}
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorMap[iconColor as keyof typeof colorMap] || colorMap.indigo}`}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
