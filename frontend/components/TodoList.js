// frontend/components/TodoList.js
import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos = [], onToggle, onDelete }) {
  if (!todos || todos.length === 0)
    return <p className="text-center text-slate-500 dark:text-slate-400">No todos yet — add your first one above.</p>;

  return (
    <div className="space-y-3">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={() => onToggle(t)} onDelete={() => onDelete(t.id)} />
      ))}
    </div>
  );
}
