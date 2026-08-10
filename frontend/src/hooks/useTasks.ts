import { useState, useEffect, useCallback } from "react";

export interface Task {
  id: string;
  title: string;
  type: "daily" | "scheduled";
  time?: string | null;
  targetDate?: string | null;
  completedAt?: string | null;
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export function useTasks(currentDateStr: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchTasks = useCallback(async () => {
    setIsLoaded(false);
    try {
      const res = await fetch(`${API_URL}/tasks?date=${currentDateStr}`);
      const data = await res.json();
      setTasks(data);
      setIsLoaded(true);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
      setIsLoaded(true);
    }
  }, [currentDateStr]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (
    title: string,
    type: "daily" | "scheduled",
    time?: string,
    targetDate?: string,
  ) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      type,
      time: time || null,
      targetDate: targetDate || null,
      completedAt: null,
    };

    try {
      await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });
      // We refetch to ensure everything is sorted nicely or wait for it
      fetchTasks();
    } catch (err) {
      console.error("Failed to save task", err);
    }
  };

  const toggleTask = async (id: string, currentlyCompleted: boolean) => {
    const newCompletedState = !currentlyCompleted;

    // Optimistic update
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completedAt: newCompletedState ? currentDateStr : null }
          : task,
      ),
    );

    try {
      await fetch(`${API_URL}/tasks/${id}/toggle`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: currentDateStr,
          completed: newCompletedState,
        }),
      });
    } catch (err) {
      console.error("Failed to toggle task", err);
      fetchTasks();
    }
  };

  const removeTask = async (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
    } catch (err) {
      console.error("Failed to remove task", err);
      fetchTasks();
    }
  };

  return {
    tasks,
    isLoaded,
    addTask,
    toggleTask,
    removeTask,
    refetch: fetchTasks,
  };
}
