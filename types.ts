
export type Priority = 'high' | 'medium' | 'low';
export type Language = 'zh' | 'en' | 'ru';
export type Category = 'work' | 'personal' | 'shopping' | 'health' | 'other';

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  createdAt: number;
}
