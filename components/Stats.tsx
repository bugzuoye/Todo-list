
import React from 'react';

interface StatsProps {
  total: number;
  completed: number;
  labels: {
    pending: string;
    completed: string;
  };
}

export const Stats: React.FC<StatsProps> = ({ total, completed, labels }) => {
  const pending = total - completed;

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-blue-600 p-4 rounded-2xl shadow-md text-white transition-all transform hover:scale-[1.02]">
        <div className="text-blue-100 text-xs font-bold uppercase tracking-wider">{labels.pending}</div>
        <div className="text-3xl font-bold mt-1">{pending}</div>
      </div>
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100 text-blue-900 transition-all transform hover:scale-[1.02]">
        <div className="text-blue-400 text-xs font-bold uppercase tracking-wider">{labels.completed}</div>
        <div className="text-3xl font-bold mt-1">{completed}</div>
      </div>
    </div>
  );
};
