
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { Stats } from './components/Stats';
import { Todo, Priority, Language, Category } from './types';
import { storage } from './services/storage';
import { translations } from './translations';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isConfirmingClearAll, setIsConfirmingClearAll] = useState(false);
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('zentodo_lang');
    return (saved as Language) || 'zh';
  });
  
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const t = translations[lang];

  const langNames = {
    zh: '简体中文',
    en: 'English',
    ru: 'Русский'
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    localStorage.setItem('zentodo_lang', lang);
  }, [lang]);

  useEffect(() => {
    const saved = storage.getTodos();
    setTodos(saved);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      storage.saveTodos(todos);
    }
  }, [todos, isLoaded]);

  const handleAddTodo = useCallback((title: string, description: string, priority: Priority, category: Category) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      description,
      completed: false,
      priority,
      category,
      createdAt: Date.now(),
    };
    setTodos(prev => [newTodo, ...prev]);
    setIsConfirmingClearAll(false);
  }, []);

  const handleToggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  const handleDeleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const handleUpdateTodo = useCallback((id: string, title: string, description: string, priority: Priority, category: Category) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, title, description, priority, category } : todo
    ));
  }, []);

  const handleClearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  }, []);

  const handleClearAll = useCallback(() => {
    if (!isConfirmingClearAll) {
      setIsConfirmingClearAll(true);
      setTimeout(() => setIsConfirmingClearAll(false), 3000);
      return;
    }
    setTodos([]);
    setIsConfirmingClearAll(false);
  }, [isConfirmingClearAll]);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggingId(id);
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, overId: string) => {
    e.preventDefault();
    if (draggingId === null || draggingId === overId) return;

    const draggingIdx = todos.findIndex(t => t.id === draggingId);
    const overIdx = todos.findIndex(t => t.id === overId);

    if (draggingIdx === -1 || overIdx === -1) return;

    const newTodos = [...todos];
    const item = newTodos.splice(draggingIdx, 1)[0];
    newTodos.splice(overIdx, 0, item);
    setTodos(newTodos);
  };

  const handleDragEnd = () => {
    setDraggingId(null);
  };

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 transition-all duration-500">
      <div className="max-w-xl mx-auto space-y-8">
        
        <header className="text-center space-y-4">
          <div className="inline-block bg-white/60 backdrop-blur-sm border border-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-bold tracking-wide mb-1 uppercase shadow-sm">
            ✨ ZenTodo
          </div>
          
          <div className="flex items-center justify-center gap-4">
            <div className="bg-blue-500 p-2 rounded-2xl shadow-lg transform hover:rotate-6 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
                <path d="M12.75 3.75a.75.75 0 0 0-1.5 0v8.25H3.75a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 .75-.75v-9Z" />
                <path d="M18.75 3.75a.75.75 0 0 0-1.5 0v11.25H11.25a.75.75 0 0 0 0 1.5h8.25a.75.75 0 0 0 .75-.75V3.75Z" />
                <path d="M12.75 18.75a.75.75 0 0 0-1.5 0v1.5H3.75a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 .75-.75v-2.25Z" />
              </svg>
            </div>
            
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">{t.title}</h1>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold transition-all border ${
                  isLangOpen 
                  ? 'bg-blue-500 border-blue-500 text-white shadow-md scale-105' 
                  : 'bg-white/70 border-blue-100 text-blue-500 hover:bg-white hover:shadow-sm'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
                <span className="uppercase">{lang}</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={`w-3 h-3 transition-transform ${isLangOpen ? 'rotate-180' : ''}`}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {isLangOpen && (
                <div className="absolute top-full left-0 mt-2 w-32 bg-white rounded-2xl shadow-xl border border-blue-50 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {(['zh', 'en', 'ru'] as Language[]).map(l => (
                    <button
                      key={l}
                      onClick={() => {
                        setLang(l);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors flex items-center justify-between ${
                        lang === l 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{langNames[l]}</span>
                      {lang === l && (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <p className="text-slate-500">{t.subtitle}</p>
        </header>

        <div className="space-y-4">
          <Stats total={todos.length} completed={completedCount} labels={{ pending: t.statsPending, completed: t.statsCompleted }} />
          
          <div className="flex justify-between items-center px-1">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {t.taskList} ({todos.length})
            </div>
            <div className="flex gap-4">
              {completedCount > 0 && (
                <button 
                  onClick={handleClearCompleted}
                  className="text-xs font-semibold text-slate-400 hover:text-orange-500 transition-colors flex items-center gap-1 group"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <span>{t.clearCompleted}</span>
                </button>
              )}
              {todos.length > 0 && (
                <button 
                  onClick={handleClearAll}
                  className={`text-xs font-bold px-2 py-1 rounded-lg transition-all flex items-center gap-1 group ${
                    isConfirmingClearAll 
                      ? 'bg-red-500 text-white shadow-md' 
                      : 'text-slate-400 hover:text-red-500'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 6m-4.77 0L9.23 9m12.13 1.88-1.88 8.82A2.25 2.25 0 0 1 17.16 21H6.84a2.25 2.25 0 0 1-2.19-2.3L2.77 10.88m19.16 0A2.25 2.25 0 0 0 19.58 8.63H4.42a2.25 2.25 0 0 0-2.19 2.25m19.16 0h-1.39M14.25 8.63V5.25A2.25 2.25 0 0 0 12 3h-1.5A2.25 2.25 0 0 0 8.25 5.25v3.38" />
                  </svg>
                  <span>{isConfirmingClearAll ? t.confirmClearAll : t.clearAll}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl border border-white transform transition-all focus-within:ring-2 focus-within:ring-blue-100">
          <TodoInput onAdd={handleAddTodo} t={t} />
        </div>

        <div className="space-y-3 min-h-[200px]">
          {todos.length > 0 ? (
            <div className="space-y-4">
              {todos.map(todo => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  onToggle={handleToggleTodo} 
                  onDelete={handleDeleteTodo}
                  onUpdate={handleUpdateTodo}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDragEnd={handleDragEnd}
                  isDragging={draggingId === todo.id}
                  t={t}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 px-6 rounded-3xl border-2 border-dashed border-blue-200 bg-white/30 backdrop-blur-md animate-in fade-in zoom-in duration-500">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">{t.emptyTitle}</h3>
              <p className="text-slate-500 mt-3 max-w-xs mx-auto leading-relaxed">{t.emptyDesc}</p>
            </div>
          )}
        </div>

        <footer className="pt-12 text-center text-slate-400 text-sm pb-8">
          <p>{t.footerCopy}</p>
          <p className="mt-1 opacity-60">{t.footerStorage}</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
