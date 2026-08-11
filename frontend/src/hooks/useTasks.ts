import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { api } from "../services/api";

export interface Task {
  id: string;
  title: string;
  type: "daily" | "scheduled";
  time?: string | null;
  targetDate?: string | null;
  completedAt?: string | null;
}

export function useTasks(currentDateStr: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchTasks = useCallback(async () => {
    setIsLoaded(false);
    try {
      const res = await api.get(`/tasks?date=${currentDateStr}`);
      setTasks(res.data);
      setIsLoaded(true);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
      toast.error("Erro ao carregar tarefas");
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
      await api.post("/tasks", newTask);
      toast.success("Tarefa criada!");
      fetchTasks();
    } catch (err) {
      console.error("Failed to save task", err);
      toast.error("Erro ao criar tarefa");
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
      await api.put(`/tasks/${id}/toggle`, {
        date: currentDateStr,
        completed: newCompletedState,
      });
    } catch (err) {
      console.error("Failed to toggle task", err);
      toast.error("Erro ao atualizar tarefa");
      fetchTasks();
    }
  };

  const removeTask = async (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Tarefa removida");
    } catch (err) {
      console.error("Failed to remove task", err);
      toast.error("Erro ao remover tarefa");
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
