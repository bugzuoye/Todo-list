
import React, { useState, useEffect, useCallback } from 'react';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { Stats } from './components/Stats';
import { Todo, Priority } from './types';
import { storage } from './services/storage';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isConfirmingClearAll, setIsConfirmingClearAll] = useState(false);

  // Load todos once on mount
  useEffect(() => {
    const saved = storage.getTodos();
    setTodos(saved);
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever todos change
  useEffect(() => {
    if (isLoaded) {
      storage.saveTodos(todos);
    }
  }, [todos, isLoaded]);

  const handleAddTodo = useCallback((text: string, priority: Priority) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    setTodos(prev => [newTodo, ...prev]);
    setIsConfirmingClearAll(false); // Reset confirmation state when adding new task
  }, []);

  const handleToggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  const handleDeleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const handleUpdateTodo = useCallback((id: string, text: string, priority: Priority) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, text, priority } : todo
    ));
  }, []);

  const handleClearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  }, []);

  const handleClearAll = useCallback(() => {
    if (!isConfirmingClearAll) {
      setIsConfirmingClearAll(true);
      // Automatically cancel confirmation after 3 seconds if not clicked again
      setTimeout(() => setIsConfirmingClearAll(false), 3000);
      return;
    }
    setTodos([]);
    setIsConfirmingClearAll(false);
  }, [isConfirmingClearAll]);

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 transition-all duration-500">
      <div className="max-w-xl mx-auto space-y-8">
        {/* Header section */}
        <header className="text-center space-y-3">
          <div className="inline-block bg-white/60 backdrop-blur-sm border border-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-bold tracking-wide mb-2 uppercase shadow-sm">
            ✨ ZenTodo
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="bg-blue-500 p-2 rounded-2xl shadow-lg transform hover:rotate-6 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
                <path d="M12.75 3.75a.75.75 0 0 0-1.5 0v8.25H3.75a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 .75-.75v-9Z" />
                <path d="M18.75 3.75a.75.75 0 0 0-1.5 0v11.25H11.25a.75.75 0 0 0 0 1.5h8.25a.75.75 0 0 0 .75-.75V3.75Z" />
                <path d="M12.75 18.75a.75.75 0 0 0-1.5 0v1.5H3.75a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 .75-.75v-2.25Z" />
              </svg>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">我的待办清单</h1>
          </div>
          <p className="text-slate-500">简单、现代的任务管理方式</p>
        </header>

        {/* Stats Section */}
        <div className="space-y-4">
          <Stats total={todos.length} completed={completedCount} />
          
          <div className="flex justify-between items-center px-1">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              任务列表 ({todos.length})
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
                  <span>清空已完成</span>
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
                  <span>{isConfirmingClearAll ? '确认清空所有吗？' : '全部清空'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-white p-4 rounded-2xl shadow-xl border border-white transform transition-all focus-within:scale-[1.01]">
          <TodoInput onAdd={handleAddTodo} />
        </div>

        {/* List Section */}
        <div className="space-y-3 min-h-[200px]">
          {todos.length > 0 ? (
            <div className="space-y-3">
              {todos.map(todo => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  onToggle={handleToggleTodo} 
                  onDelete={handleDeleteTodo}
                  onUpdate={handleUpdateTodo}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 px-6 rounded-3xl border-2 border-dashed border-blue-200 bg-white/30 backdrop-blur-md animate-in fade-in zoom-in duration-500">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-blue-400 blur-2xl opacity-20 rounded-full animate-pulse"></div>
                <div className="relative bg-gradient-to-tr from-blue-100 to-purple-100 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto rotate-6 shadow-sm border border-white">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-blue-500/80">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">清单已就绪！</h3>
              <p className="text-slate-500 mt-3 max-w-xs mx-auto leading-relaxed">
                现在还没有任何任务。开始记录你的奇思妙想，让今天变得充实有序。
              </p>
              <div className="mt-8 flex justify-center">
                <div className="animate-bounce p-2 bg-blue-50 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5 text-blue-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="pt-12 text-center text-slate-400 text-sm pb-8">
          <p>© ZenTodo · 高效从简单开始</p>
          <p className="mt-1 opacity-60">数据已加密存储于您的浏览器本地</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
