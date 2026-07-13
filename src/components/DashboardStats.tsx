"use client";

import type { Task } from "@/types/task";

interface DashboardStatsProps {
  tasks: Task[];
}

export default function DashboardStats({ tasks }: DashboardStatsProps) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "DONE").length;
  const inProgress = tasks.filter((t) => t.status === "IN_PROGRESS").length;
  const highPriority = tasks.filter(
    (t) => t.priority === "HIGH" && t.status !== "DONE"
  ).length;

  const stats = [
    { label: "Total Tasks", value: total },
    { label: "In Progress", value: inProgress },
    { label: "Completed", value: done },
    { label: "High Priority Open", value: highPriority },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border border-slate-200 bg-white p-4 text-center shadow-sm"
        >
          <div className="text-2xl font-semibold text-slate-900">
            {stat.value}
          </div>
          <div className="mt-1 text-xs text-slate-500">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
