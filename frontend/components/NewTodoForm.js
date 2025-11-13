// frontend/components/NewTodoForm.js
'use client';
import React, { useState } from 'react';

export default function NewTodoForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setBusy(true);
    try {
      await onCreate(title.trim(), description.trim() || null);
      setTitle('');
      setDescription('');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
      <input
        className="col-span-2 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="New todo title"
        required
      />
      <div className="flex gap-2">
        <input
          className="flex-1 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description"
          aria-label="New todo description"
        />
        <button
          disabled={busy}
          className="px-4 py-2 rounded-md bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-60 transition"
          type="submit"
        >
          {busy ? 'Adding...' : 'Add'}
        </button>
      </div>
    </form>
  );
}
