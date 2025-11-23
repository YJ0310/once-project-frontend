"use client";

import { useState } from "react";
import { Plus, CheckSquare, Square, Calendar, Flag } from "lucide-react";

type Priority = "high" | "medium" | "low";

interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate: string;
  category: string;
}

export default function TasksPage() {
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  const tasks: Task[] = [
    { id: 1, title: "Follow up with John Doe", completed: false, priority: "high", dueDate: "2024-02-10", category: "Sales" },
    { id: 2, title: "Prepare proposal for Jane Smith", completed: false, priority: "high", dueDate: "2024-02-12", category: "Sales" },
    { id: 3, title: "Schedule demo call", completed: true, priority: "medium", dueDate: "2024-02-08", category: "Marketing" },
    { id: 4, title: "Update CRM records", completed: false, priority: "low", dueDate: "2024-02-15", category: "Admin" },
    { id: 5, title: "Send contract to Mike Johnson", completed: true, priority: "high", dueDate: "2024-02-05", category: "Sales" },
  ];

  const filteredTasks = tasks.filter(task => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const priorityColors: Record<Priority, string> = {
    high: "text-red-600 bg-red-100",
    medium: "text-yellow-600 bg-yellow-100",
    low: "text-green-600 bg-green-100",
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Tasks
          </h1>
          <p className="text-gray-600">Manage your to-do list</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition">
          <Plus className="w-5 h-5" />
          Add Task
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="glass-card rounded-3xl p-2 inline-flex gap-2">
        {(["all", "pending", "completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-xl font-medium transition ${
              filter === f
                ? "bg-black text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`glass-card rounded-2xl p-6 hover:scale-[1.01] transition ${
              task.completed ? "opacity-60" : ""
            }`}
          >
            <div className="flex items-start gap-4">
              <button className="mt-1">
                {task.completed ? (
                  <CheckSquare className="w-6 h-6 text-green-600" />
                ) : (
                  <Square className="w-6 h-6 text-gray-400" />
                )}
              </button>
              <div className="flex-1">
                <h3 className={`text-lg font-semibold mb-2 ${task.completed ? "line-through" : ""}`}>
                  {task.title}
                </h3>
                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {task.dueDate}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
                    <Flag className="w-3 h-3 inline mr-1" />
                    {task.priority}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium">
                    {task.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
