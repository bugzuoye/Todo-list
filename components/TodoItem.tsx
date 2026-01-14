
import React, { useState, useRef, useEffect } from 'react';
import { Todo, Priority } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string, priority: Priority) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim(), todo.priority);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const priorityColors = {
    high: 'border-l-red-500',
    medium: 'border-l-orange-500',
    low: 'border-l-green-500',
  };

  const priorityLabels = {
    high: { text: '高', bg: 'bg-red-100 text-red-600' },
    medium: { text: '中', bg: 'bg-orange-100 text-orange-600' },
    low: { text: '低', bg: 'bg-green-100 text-green-600' },
  };

  return (
    <div className={`group flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-transparent border-l-4 ${priorityColors[todo.priority]} hover:border-blue-100 hover:border-l-4 transition-all hover:shadow-md`}>
      <div className="flex items-center gap-3 flex-1 overflow-hidden">
        {!isEditing && (
          <button
            onClick={() => onToggle(todo.id)}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
              todo.completed 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'border-slate-300 bg-white text-transparent group-hover:border-blue-300'
            }`}
          >
            {todo.completed && (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            )}
          </button>
        )}

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-blue-50 px-2 py-1 rounded border border-blue-200 outline-none text-lg"
          />
        ) : (
          <div className="flex items-center gap-2 flex-1 overflow-hidden">
            <span 
              className={`text-lg transition-all truncate select-none ${
                todo.completed ? 'text-slate-400 line-through' : 'text-slate-700'
              }`}
              onClick={() => onToggle(todo.id)}
              style={{ cursor: 'pointer' }}
            >
              {todo.text}
            </span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${priorityLabels[todo.priority].bg} flex-shrink-0`}>
              {priorityLabels[todo.priority].text}
            </span>
          </div>
        )}
      </div>

      <div className="ml-4 flex items-center gap-1">
        {!isEditing && (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
              title="编辑任务"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
              title="删除任务"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 6m-4.77 0L9.23 9m12.13 1.88-1.88 8.82A2.25 2.25 0 0 1 17.16 21H6.84a2.25 2.25 0 0 1-2.19-2.3L2.77 10.88m19.16 0A2.25 2.25 0 0 0 19.58 8.63H4.42a2.25 2.25 0 0 0-2.19 2.25m19.16 0h-1.39M14.25 8.63V5.25A2.25 2.25 0 0 0 12 3h-1.5A2.25 2.25 0 0 0 8.25 5.25v3.38" />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
};
