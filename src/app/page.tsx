"use client";

import { useEffect, useState, useCallback } from "react";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";
import DashboardStats from "@/components/DashboardStats";
import type { Task, CreateTaskInput, Status } from "@/types/task";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Status | "ALL">("ALL");

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tasks");
      if (!res.ok) throw new Error("Failed to load tasks");
      const data = await res.json();
      setTasks(data.tasks);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreate = async (input: CreateTaskInput) => {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (res.ok) {
      const data = await res.json();
      setTasks((prev) => [data.task, ...prev]);
    }
  };

  const handleStatusChange = async (id: string, status: Status) => {
    // Optimistic update — reflect the change immediately, then persist it.
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  };

  const handleDelete = async (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  };

  const visibleTasks =
    filter === "ALL" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">TaskFlow</h1>
        <p className="mt-1 text-sm text-slate-500">
          A full-stack task manager built with Next.js, TypeScript, and PostgreSQL.
        </p>
      </header>

      <section className="mb-6">
        <DashboardStats tasks={tasks} />
      </section>

      <section className="mb-6">
        <TaskForm onCreate={handleCreate} />
      </section>

      <section className="mb-4 flex gap-2">
        {(["ALL", "TODO", "IN_PROGRESS", "DONE"] as const).map((value) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              filter === value
                ? "bg-brand-500 text-white"
                : "bg-white text-slate-500 border border-slate-200"
            }`}
          >
            {value === "ALL" ? "All" : value.replace("_", " ")}
          </button>
        ))}
      </section>

      {loading && <p className="text-sm text-slate-400">Loading tasks…</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {visibleTasks.length === 0 && (
            <p className="col-span-full text-sm text-slate-400">
              No tasks yet — add your first one above.
            </p>
          )}
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}
    </main>
  );
}
