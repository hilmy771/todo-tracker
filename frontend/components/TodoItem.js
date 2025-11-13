// frontend/components/TodoItem.js
import React from 'react';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-lg shadow-sm bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
      <input
        aria-label={`Mark ${todo.title} completed`}
        type="checkbox"
        checked={!!todo.completed}
        onChange={onToggle}
        className="mt-1 h-5 w-5 rounded text-brand-500 focus:ring-brand-500"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-4">
          <div className={`font-medium ${todo.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
            {todo.title}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onDelete}
              className="text-sm px-2 py-1 rounded-md bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 hover:bg-red-100 transition"
            >
              Delete
            </button>
          </div>
        </div>
        {todo.description && <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{todo.description}</div>}
      </div>
    </div>
  );
}
