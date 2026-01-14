
import React, { useState } from 'react';
import { Priority, Category } from '../types';

interface TodoInputProps {
  onAdd: (title: string, description: string, priority: Priority, category: Category) => void;
  t: any;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAdd, t }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('work');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      onAdd(title.trim(), description.trim(), priority, category);
      setTitle('');
      setDescription('');
    }
  };

  const priorityConfig = {
    high: { label: t.high, active: 'ring-red-400 bg-red-500 text-white', inactive: 'bg-red-50 text-red-500 border-red-100' },
    medium: { label: t.medium, active: 'ring-orange-400 bg-orange-500 text-white', inactive: 'bg-orange-50 text-orange-500 border-orange-100' },
    low: { label: t.low, active: 'ring-green-400 bg-green-500 text-white', inactive: 'bg-green-50 text-green-500 border-green-100' },
  };

  const categories: Category[] = ['work', 'personal', 'shopping', 'health', 'other'];

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t.inputTitlePlaceholder}
          className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all shadow-inner font-bold"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={t.inputDescPlaceholder}
          rows={2}
          className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all shadow-inner resize-none text-sm"
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          {/* Priority */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.priority}</span>
            <div className="flex gap-1.5">
              {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    priority === p ? priorityConfig[p].active + ' ring-2 ring-offset-1' : priorityConfig[p].inactive
                  }`}
                >
                  {priorityConfig[p].label}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.category}</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full px-3 py-1.5 rounded-lg text-xs font-bold border border-blue-100 bg-white text-blue-600 focus:ring-2 focus:ring-blue-400 outline-none"
            >
              {categories.map(c => (
                <option key={c} value={c}>{t[c]}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={!title.trim() || !description.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white px-5 py-3 rounded-xl font-bold transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2 mt-4"
        >
          <span>{t.addButton}</span>
        </button>
      </form>
    </div>
  );
};
