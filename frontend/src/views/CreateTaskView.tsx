import { useState, useEffect, useCallback } from "react";
import type { Task } from "../hooks/useTasks";
import { getTodayString } from "../utils/dateUtils";
import { TrashIcon } from "../components/icons";
import { api } from "../services/api";
import { toast } from "sonner";

function CreateTaskForm({ type }: { type: "daily" | "scheduled" }) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState(getTodayString());
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  
  // Removed useTasks coupling

  const fetchAll = useCallback(() => {
    api
      .get("/tasks")
      .then((res) => {
        setAllTasks(res.data.filter((t: any) => t.type === type));
      })
      .catch((err) => console.error(err));
  }, [type]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    try {
      const newTask = {
        id: crypto.randomUUID(),
        title,
        type,
        time: time || null,
        targetDate: type === "scheduled" ? date : null,
        completedAt: null,
      };
      await api.post("/tasks", newTask);
      toast.success("Tarefa criada!");
      fetchAll();
    } catch (err) {
      toast.error("Erro ao criar tarefa");
    }

    // Reset form
    setTitle("");
    setTime("");
    if (type === "scheduled") {
      setDate(getTodayString());
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Tarefa removida");
      fetchAll();
    } catch (err) {
      toast.error("Erro ao remover tarefa");
    }
  };

  return (
    <div className="flex flex-col flex-1 px-4 pt-6 pb-24 h-full overflow-y-auto">
      <h1 className="text-lg font-bold text-white mb-6">
        {type === "daily" ? "Gerenciar rotina" : "Meus agendamentos"}
      </h1>
      <form onSubmit={onSubmit} className="flex flex-col gap-4 shrink-0">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-400">
            Nome da Tarefa
          </label>
          <input
            type="text"
            placeholder="Ex: Tomar água"
            className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-400">Horário</label>
          <input
            type="time"
            className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none w-full"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </div>

        {type === "scheduled" && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-gray-400">Data</label>
            <input
              type="date"
              className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none w-full"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={getTodayString()}
              required
            />
          </div>
        )}

        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg py-3 active:scale-[0.98] transition-transform"
          >
            Criar Tarefa
          </button>
        </div>
      </form>

      <div className="mt-8">
        <h2 className="text-sm font-bold text-white mb-3">
          {type === "daily"
            ? "Rotinas Registradas"
            : "Agendamentos Registrados"}
        </h2>
        <div className="flex flex-col gap-3">
          {allTasks.length === 0 ? (
            <p className="text-sm text-gray-500">Nenhuma tarefa registrada.</p>
          ) : (
            allTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between bg-gray-800 p-2 rounded-xl border border-gray-700/50"
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold text-gray-100 truncate">
                    {task.title}
                  </span>
                  <span className="text-[10px] text-indigo-400 mt-0.5 font-medium">
                    ⏰ {task.time || "Sem horário"}
                    {task.type === "scheduled" && ` • 📅 ${task.targetDate}`}
                  </span>
                </div>
                <button
                  onClick={() => handleRemove(task.id)}
                  className="p-1.5 text-gray-500 hover:text-red-400 transition-colors rounded-full"
                >
                  <TrashIcon />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function CreateRoutineView() {
  return <CreateTaskForm type="daily" />;
}

export function CreateScheduledView() {
  return <CreateTaskForm type="scheduled" />;
}
