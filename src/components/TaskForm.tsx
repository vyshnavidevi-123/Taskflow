"use client";

import { useState, FormEvent } from "react";
import type { CreateTaskInput, Priority } from "@/types/task";

interface TaskFormProps {
  onCreate: (input: CreateTaskInput) => Promise<void>;
}

export default function TaskForm({ onCreate }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");
  const [priority, setPriority] = useState<Priority>("MEDIUM");
  const [dueDate, setDueDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    try {
      await onCreate({
        title: title.trim(),
        category: category.trim() || "General",
        priority,
        dueDate: dueDate || undefined,
      });
      setTitle("");
      setCategory("General");
      setPriority("MEDIUM");
      setDueDate("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label className="mb-1 block text-xs font-medium text-slate-500">
          Task
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to get done?"
          className="w-full rounded border border-slate-200 px-3 py-2 text-sm"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-500">
          Category
        </label>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded border border-slate-200 px-3 py-2 text-sm sm:w-32"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-500">
          Priority
        </label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="w-full rounded border border-slate-200 px-3 py-2 text-sm sm:w-28"
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-500">
          Due date
        </label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full rounded border border-slate-200 px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50"
      >
        {submitting ? "Adding…" : "Add Task"}
      </button>
    </form>
  );
}
