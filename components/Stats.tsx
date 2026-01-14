
import React from 'react';

interface StatsProps {
  total: number;
  completed: number;
}

export const Stats: React.FC<StatsProps> = ({ total, completed }) => {
  const pending = total - completed;

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-blue-600 p-4 rounded-2xl shadow-md text-white">
        <div className="text-blue-100 text-sm font-medium uppercase tracking-wider">未完成</div>
        <div className="text-3xl font-bold mt-1">{pending}</div>
      </div>
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100 text-blue-900">
        <div className="text-blue-400 text-sm font-medium uppercase tracking-wider">已完成</div>
        <div className="text-3xl font-bold mt-1">{completed}</div>
      </div>
    </div>
  );
};
