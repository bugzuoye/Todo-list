
import React, { useState } from 'react';
import { Priority } from '../types';

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim(), priority);
      setText('');
    }
  };

  const priorityConfig = {
    high: { label: '高', color: 'bg-red-500', active: 'ring-red-400 bg-red-500 text-white', inactive: 'bg-red-50 text-red-500 border-red-100' },
    medium: { label: '中', color: 'bg-orange-500', active: 'ring-orange-400 bg-orange-500 text-white', inactive: 'bg-orange-50 text-orange-500 border-orange-100' },
    low: { label: '低', color: 'bg-green-500', active: 'ring-green-400 bg-green-500 text-white', inactive: 'bg-green-50 text-green-500 border-green-100' },
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2 w-full">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="今天要做什么？"
          className="flex-1 px-4 py-3 rounded-xl border border-blue-100 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all shadow-sm"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-5 py-3 rounded-xl font-medium transition-all shadow-md active:scale-95 flex items-center gap-2 whitespace-nowrap"
        >
          <span>➕ 添加任务</span>
        </button>
      </form>
      <div className="flex items-center gap-3 px-1">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">优先级:</span>
        <div className="flex gap-2">
          {(['low', 'medium', 'high'] as Priority[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                priority === p ? priorityConfig[p].active + ' ring-2 ring-offset-1' : priorityConfig[p].inactive
              }`}
            >
              {priorityConfig[p].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
