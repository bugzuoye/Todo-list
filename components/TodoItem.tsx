
import React, { useState, useRef, useEffect } from 'react';
import { Todo, Priority, Category } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string, description: string, priority: Priority, category: Category) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragOver: (e: React.DragEvent, id: string) => void;
  onDragEnd: () => void;
  isDragging: boolean;
  t: any;
}

export const TodoItem: React.FC<TodoItemProps> = ({ 
  todo, onToggle, onDelete, onUpdate, 
  onDragStart, onDragOver, onDragEnd, isDragging,
  t 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editTitle.trim() && editDesc.trim()) {
      onUpdate(todo.id, editTitle.trim(), editDesc.trim(), todo.priority, todo.category);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditTitle(todo.title);
      setEditDesc(todo.description);
      setIsEditing(false);
    }
  };

  const priorityColors = {
    high: 'border-l-red-500',
    medium: 'border-l-orange-500',
    low: 'border-l-green-500',
  };

  const categoryConfigs = {
    work: 'bg-blue-50 text-blue-600',
    personal: 'bg-purple-50 text-purple-600',
    shopping: 'bg-pink-50 text-pink-600',
    health: 'bg-emerald-50 text-emerald-600',
    other: 'bg-slate-50 text-slate-600',
  };

  return (
    <div 
      draggable={!isEditing}
      onDragStart={(e) => onDragStart(e, todo.id)}
      onDragOver={(e) => onDragOver(e, todo.id)}
      onDragEnd={onDragEnd}
      className={`group flex flex-col p-4 bg-white rounded-2xl shadow-sm border border-transparent border-l-4 ${priorityColors[todo.priority]} hover:border-blue-100 hover:border-l-4 transition-all hover:shadow-md ${isDragging ? 'opacity-40 scale-[0.98]' : 'opacity-100'} cursor-grab active:cursor-grabbing`}
    >
      <div className="flex items-start gap-3">
        {/* Drag Handle & Checkbox */}
        <div className="flex flex-col items-center gap-2 mt-1">
          <div className="text-slate-200 group-hover:text-slate-300 transition-colors flex-shrink-0 cursor-grab">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </div>
          <button
            onClick={() => onToggle(todo.id)}
            className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all flex-shrink-0 ${
              todo.completed 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'border-slate-200 bg-white text-transparent hover:border-blue-300'
            }`}
          >
            {todo.completed && (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={4} stroke="currentColor" className="w-3 h-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-1 overflow-hidden">
          {isEditing ? (
            <div className="space-y-2 pr-4">
              <input
                ref={inputRef}
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full bg-blue-50 px-2 py-1 rounded border border-blue-200 outline-none font-bold"
                onKeyDown={handleKeyDown}
              />
              <textarea
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                className="w-full bg-blue-50 px-2 py-1 rounded border border-blue-200 outline-none text-sm"
                onKeyDown={handleKeyDown}
                rows={2}
              />
              <div className="flex gap-2">
                <button onClick={handleSave} className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">SAVE</button>
                <button onClick={() => setIsEditing(false)} className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">CANCEL</button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <h3 className={`font-bold text-lg leading-tight truncate transition-all ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                  {todo.title}
                </h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter ${categoryConfigs[todo.category]} shadow-sm`}>
                  {t[todo.category]}
                </span>
              </div>
              <p className={`text-sm leading-relaxed transition-all ${todo.completed ? 'text-slate-300 line-through' : 'text-slate-500'}`}>
                {todo.description}
              </p>
            </>
          )}
        </div>

        {/* Actions */}
        {!isEditing && (
          <div className="flex flex-col gap-1">
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 text-slate-300 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
              title={t.editTitle}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
              title={t.deleteTitle}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 6m-4.77 0L9.23 9m12.13 1.88-1.88 8.82A2.25 2.25 0 0 1 17.16 21H6.84a2.25 2.25 0 0 1-2.19-2.3L2.77 10.88m19.16 0A2.25 2.25 0 0 0 19.58 8.63H4.42a2.25 2.25 0 0 0-2.19 2.25m19.16 0h-1.39M14.25 8.63V5.25A2.25 2.25 0 0 0 12 3h-1.5A2.25 2.25 0 0 0 8.25 5.25v3.38" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
