'use client';

import { useState, useEffect } from 'react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

type Filter = 'all' | 'active' | 'completed';

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load todos from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('todos');
    if (stored) {
      setTodos(JSON.parse(stored));
    }
    setIsLoaded(true);
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto fade-in">
      {/* Add Todo Form */}
      <form onSubmit={addTodo} className="mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--border)] 
                       text-[var(--card-foreground)] placeholder:text-[var(--muted-foreground)]
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent
                       transition-all duration-200"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-xl
                       font-medium hover:opacity-90 active:scale-95 transition-all duration-200
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2"
          >
            Add
          </button>
        </div>
      </form>

      {/* Filter Tabs */}
      <div className="flex gap-1 p-1 mb-4 bg-[var(--muted)] rounded-xl">
        {(['all', 'active', 'completed'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                       ${filter === f 
                         ? 'bg-[var(--card)] text-[var(--card-foreground)] shadow-sm' 
                         : 'text-[var(--muted-foreground)] hover:text-[var(--card-foreground)]'}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === 'all' && <span className="ml-1.5 text-xs opacity-60">({todos.length})</span>}
            {f === 'active' && <span className="ml-1.5 text-xs opacity-60">({activeCount})</span>}
            {f === 'completed' && <span className="ml-1.5 text-xs opacity-60">({completedCount})</span>}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div className="bg-[var(--card)] rounded-2xl border border-[var(--border)] overflow-hidden shadow-sm">
        {filteredTodos.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-4xl mb-3">
              {filter === 'completed' ? '🎉' : '📝'}
            </div>
            <p className="text-[var(--muted-foreground)]">
              {filter === 'all' && 'No todos yet. Add one above!'}
              {filter === 'active' && 'No active todos. Great job!'}
              {filter === 'completed' && 'No completed todos yet.'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[var(--border)]">
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className="todo-item flex items-center gap-4 p-4 hover:bg-[var(--muted)] transition-colors duration-150 group"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                <span
                  className={`flex-1 transition-all duration-200 ${
                    todo.completed
                      ? 'text-[var(--muted-foreground)] line-through'
                      : 'text-[var(--card-foreground)]'
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="p-2 text-[var(--muted-foreground)] hover:text-[var(--destructive)] 
                             opacity-0 group-hover:opacity-100 transition-all duration-200
                             hover:bg-[var(--destructive)]/10 rounded-lg"
                  aria-label="Delete todo"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        {todos.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 bg-[var(--muted)]/50 border-t border-[var(--border)]">
            <span className="text-sm text-[var(--muted-foreground)]">
              {activeCount} item{activeCount !== 1 ? 's' : ''} left
            </span>
            {completedCount > 0 && (
              <button
                onClick={clearCompleted}
                className="text-sm text-[var(--muted-foreground)] hover:text-[var(--destructive)] transition-colors"
              >
                Clear completed
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
