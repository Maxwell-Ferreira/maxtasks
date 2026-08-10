import { useState, useEffect, useRef } from "react";
import { useTasks, type Task } from "./hooks/useTasks";

const getTodayString = () => new Date().toISOString().split("T")[0];

const generateDays = (pastDays: number, futureDays: number) => {
  const days = [];
  const today = new Date();
  for (let i = -pastDays; i <= futureDays; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      dateStr: d.toISOString().split("T")[0],
      dayName: d
        .toLocaleDateString("pt-BR", { weekday: "short" })
        .charAt(0)
        .toUpperCase(),
      dayNum: d.getDate(),
    });
  }
  return days;
};

const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const TrashIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const HomeIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);
const RepeatIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="1 4 1 10 7 10"></polyline>
    <polyline points="23 20 23 14 17 14"></polyline>
    <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
  </svg>
);
const CalendarIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);
const SettingsIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function App() {
  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const { tasks, isLoaded, toggleTask, removeTask, addTask } =
    useTasks(selectedDate);

  const [activeTab, setActiveTab] = useState<
    "home" | "create-daily" | "create-scheduled" | "settings"
  >("home");
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [notificationOffset, setNotificationOffset] = useState(5);
  const [isTodayVisible, setIsTodayVisible] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === "settings" && !settingsLoaded) {
      fetch(`${API_URL}/settings`)
        .then((res) => res.json())
        .then((data) => {
          if (data.notification_offset) {
            setNotificationOffset(Number(data.notification_offset));
          }
          setSettingsLoaded(true);
        })
        .catch((err) => console.error(err));
    }
  }, [activeTab, settingsLoaded]);

  // Scroll to today on mount and Setup Intersection Observer
  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    if (activeTab === "home" && carouselRef.current) {
      const timeoutId = setTimeout(() => {
        const todayEl = document.getElementById(`day-${getTodayString()}`);
        const container = carouselRef.current;

        if (todayEl && container) {
          // Scroll to center
          const scrollLeft =
            todayEl.offsetLeft -
            container.clientWidth / 2 +
            todayEl.clientWidth / 2;
          container.scrollTo({ left: scrollLeft, behavior: "smooth" });

          // Setup observer
          observer = new IntersectionObserver(
            ([entry]) => {
              setIsTodayVisible(entry.isIntersecting);
            },
            {
              root: container,
              threshold: 0.5,
            },
          );
          observer.observe(todayEl);
        }
      }, 50); // slight delay to ensure DOM is ready

      return () => {
        clearTimeout(timeoutId);
        if (observer) observer.disconnect();
      };
    }
  }, [activeTab]);

  // Scroll to the next upcoming task for today
  useEffect(() => {
    if (activeTab === "home" && isLoaded && selectedDate === getTodayString()) {
      setTimeout(() => {
        const now = new Date();
        const currentHours = now.getHours().toString().padStart(2, "0");
        const currentMinutes = now.getMinutes().toString().padStart(2, "0");
        const currentTimeStr = `${currentHours}:${currentMinutes}`;

        const sortedTasks = [...tasks].sort((a, b) => {
          const timeA = a.time || "99:99";
          const timeB = b.time || "99:99";
          return timeA.localeCompare(timeB);
        });

        // Procurar primeira tarefa que tem horário maior ou igual ao atual
        let targetTask = sortedTasks.find(
          (t) => t.time && t.time >= currentTimeStr,
        );

        // Se todas as tarefas já passaram, pegar a última que tem horário
        if (!targetTask) {
          const tasksWithTime = sortedTasks.filter((t) => t.time);
          if (tasksWithTime.length > 0) {
            targetTask = tasksWithTime[tasksWithTime.length - 1];
          }
        }

        if (targetTask) {
          const el = document.getElementById(`task-${targetTask.id}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      }, 100);
    }
  }, [isLoaded, activeTab, selectedDate, tasks]);

  const handleSaveSettings = async () => {
    try {
      await fetch(`${API_URL}/settings`, {
        method: "POST",
        body: JSON.stringify({
          notification_offset: notificationOffset.toString(),
        }),
        headers: { "Content-Type": "application/json" },
      });
      alert("Configurações salvas!");
    } catch (err) {
      alert("Erro ao salvar");
    }
  };

  // Request notification permission automatically on load
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      // Pequeno delay para garantir que o SW registrou e a DOM carregou
      setTimeout(() => {
        handleSubscribe(true);
      }, 2000);
    }
  }, []);

  const handleSubscribe = async (silent = false) => {
    try {
      const response = await fetch(`${API_URL}/vapidPublicKey`);
      const vapidPublicKey = (await response.text()).trim();

      const padding = "=".repeat((4 - (vapidPublicKey.length % 4)) % 4);
      const base64 = (vapidPublicKey + padding)
        .replace(/\-/g, "+")
        .replace(/_/g, "/");
      const rawData = window.atob(base64);
      const convertedVapidKey = new Uint8Array(rawData.length);
      for (let i = 0; i < rawData.length; ++i) {
        convertedVapidKey[i] = rawData.charCodeAt(i);
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: convertedVapidKey,
      });

      const responseSub = await fetch(`${API_URL}/subscribe`, {
        method: "POST",
        body: JSON.stringify(subscription),
        headers: { "Content-Type": "application/json" },
      });
      if (!responseSub.ok) {
        const errorText = await responseSub.text();
        throw new Error(`Erro do servidor: ${errorText}`);
      }
      if (!silent) alert("Inscrito para notificações com sucesso!");
    } catch (err) {
      console.error(err);
      if (!silent)
        alert(
          `Erro ao se inscrever nas notificações: ${err instanceof Error ? err.message : String(err)}`,
        );
    }
  };

  const renderHome = () => {
    const days = generateDays(14, 30); // Last 14 days, next 30 days
    const todayStr = getTodayString();

    const sortedTasks = [...tasks].sort((a, b) => {
      const timeA = a.time || "99:99";
      const timeB = b.time || "99:99";
      return timeA.localeCompare(timeB);
    });

    return (
      <div className="flex flex-col flex-1 overflow-hidden pb-24 px-4 pt-6">
        <div className="shrink-0">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-lg font-bold text-white tracking-tight">
              Meu dia
            </h1>
            {!isTodayVisible && (
              <button
                onClick={() => {
                  setSelectedDate(todayStr);
                  const todayEl = document.getElementById(`day-${todayStr}`);
                  if (todayEl && carouselRef.current) {
                    const container = carouselRef.current;
                    const scrollLeft =
                      todayEl.offsetLeft -
                      container.clientWidth / 2 +
                      todayEl.clientWidth / 2;
                    container.scrollTo({
                      left: scrollLeft,
                      behavior: "smooth",
                    });
                  }
                }}
                className="text-sm font-semibold bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full active:scale-95 transition-transform"
              >
                Hoje
              </button>
            )}
          </div>

          {/* Date Carousel */}
          <div
            ref={carouselRef}
            className="flex gap-3 overflow-x-auto no-scrollbar mb-8 snap-x"
          >
            {days.map((d) => {
              const isSelected = d.dateStr === selectedDate;
              const isToday = d.dateStr === todayStr;
              return (
                <div
                  key={d.dateStr}
                  id={`day-${d.dateStr}`}
                  onClick={() => setSelectedDate(d.dateStr)}
                  className={`snap-center shrink-0 flex flex-col items-center justify-center w-12 h-14 rounded-xl cursor-pointer transition-all ${
                    isSelected
                      ? "bg-indigo-600 shadow-lg shadow-indigo-600/30"
                      : "bg-gray-800 border border-gray-700/50 hover:bg-gray-700"
                  }`}
                >
                  <span
                    className={`text-[10px] font-medium ${isSelected ? "text-indigo-100" : "text-gray-400"}`}
                  >
                    {isToday ? "HOJE" : d.dayName}
                  </span>
                  <span
                    className={`text-base font-bold ${isSelected ? "text-white" : "text-gray-200"}`}
                  >
                    {d.dayNum}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
          {!isLoaded ? (
            <div className="flex justify-center mt-10">
              <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : sortedTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center mt-12 text-center px-4">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4 text-gray-500">
                <CalendarIcon />
              </div>
              <p className="text-gray-400 font-medium">
                Nenhuma tarefa para este dia.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Aproveite para descansar ou adicione novas tarefas pelo menu
                inferior.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {sortedTasks.map((task) => {
                const isChecked = !!task.completedAt;
                return (
                  <div
                    key={task.id}
                    id={`task-${task.id}`}
                    className={`flex items-center justify-between p-2 rounded-xl border transition-all ${
                      isChecked
                        ? "bg-gray-800/40 border-gray-800/50"
                        : "bg-gray-800 border-gray-700/50 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 overflow-hidden">
                      <button
                        onClick={() => toggleTask(task.id, isChecked)}
                        className={`shrink-0 flex items-center justify-center w-5 h-5 rounded transition-colors ${
                          isChecked
                            ? "bg-indigo-500 text-white border-transparent"
                            : "border-2 border-gray-500 text-transparent"
                        }`}
                      >
                        {isChecked && <CheckIcon />}
                      </button>
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`text-sm font-semibold truncate transition-colors ${isChecked ? "text-gray-500 line-through" : "text-gray-100"}`}
                        >
                          {task.title}
                        </span>
                        <div className="flex items-center gap-2 mt-0.5">
                          {task.time && (
                            <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">
                              {task.time}
                            </span>
                          )}
                          <span className="text-[10px] text-gray-500">
                            {task.type === "daily" ? "Diária" : "Pontual"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeTask(task.id)}
                      className="p-1.5 text-gray-500 hover:text-red-400 transition-colors rounded-full"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const CreateForm = ({ type }: { type: "daily" | "scheduled" }) => {
    const [title, setTitle] = useState("");
    const [time, setTime] = useState("");
    const [date, setDate] = useState(getTodayString());
    const [allTasks, setAllTasks] = useState<Task[]>([]);

    const fetchAll = () => {
      fetch(`${API_URL}/tasks`)
        .then((res) => res.json())
        .then((data) => {
          setAllTasks(data.filter((t: any) => t.type === type));
        })
        .catch((err) => console.error(err));
    };

    useEffect(() => {
      fetchAll();
    }, [type]);

    const onSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!title) return;

      await addTask(title, type, time, type === "scheduled" ? date : undefined);
      fetchAll(); // Atualiza a lista após adicionar

      // Reset form
      setTitle("");
      setTime("");
      if (type === "scheduled") {
        setDate(getTodayString());
      }
    };

    const handleRemove = async (id: string) => {
      await removeTask(id);
      fetchAll(); // Atualiza a lista após remover
    };

    return (
      <div className="flex flex-col flex-1 px-4 pt-6 pb-24">
        <h1 className="text-lg font-bold text-white mb-6">
          {type === "daily" ? "Gerenciar rotina" : "Meus agendamentos"}
        </h1>
        <form onSubmit={onSubmit} className="flex flex-col gap-4 flex-1">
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
              <p className="text-sm text-gray-500">
                Nenhuma tarefa registrada.
              </p>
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
  };

  const renderSettings = () => (
    <div className="flex flex-col flex-1 px-4 pt-6 pb-24">
      <h1 className="text-lg font-bold text-white mb-5">Ajustes</h1>

      <div className="bg-gray-800 border border-gray-700/50 rounded-xl p-4 mb-5">
        <h2 className="text-sm font-semibold text-white mb-1">Notificações</h2>
        <p className="text-xs text-gray-400 mb-4">
          Ative as notificações para ser lembrado de suas tarefas nos horários
          marcados.
        </p>
        <button
          onClick={() => handleSubscribe(false)}
          className="w-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-sm font-medium rounded-lg py-2.5 active:scale-[0.98] transition-transform"
        >
          Habilitar Push no Dispositivo
        </button>
      </div>

      <div className="bg-gray-800 border border-gray-700/50 rounded-xl p-4">
        <h2 className="text-sm font-semibold text-white mb-1">Antecedência</h2>
        <p className="text-xs text-gray-400 mb-4">
          Quantos minutos antes deseja receber o lembrete?
        </p>
        <div className="flex items-center gap-3">
          <input
            type="number"
            className="bg-gray-900 border border-gray-700 text-white text-sm rounded-lg p-2 w-20 text-center focus:ring-2 focus:ring-indigo-500 outline-none"
            value={notificationOffset}
            onChange={(e) => setNotificationOffset(Number(e.target.value))}
            min="0"
          />
          <span className="text-sm text-gray-300 font-medium">minutos</span>
        </div>
        <button
          onClick={handleSaveSettings}
          className="w-full bg-indigo-600 text-white text-sm font-medium rounded-lg py-2.5 mt-4 active:scale-[0.98] transition-transform"
        >
          Salvar
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-gray-900 relative">
      {/* Dynamic Content */}
      {activeTab === "home" && renderHome()}
      {activeTab === "create-daily" && <CreateForm type="daily" />}
      {activeTab === "create-scheduled" && <CreateForm type="scheduled" />}
      {activeTab === "settings" && renderSettings()}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-gray-800/90 backdrop-blur-md border-t border-gray-700/50 pb-safe">
        <div className="flex justify-around items-center h-16">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${activeTab === "home" ? "text-indigo-500" : "text-gray-500 hover:text-gray-300"}`}
          >
            <HomeIcon />
            <span className="text-[10px] font-semibold">Início</span>
          </button>

          <button
            onClick={() => setActiveTab("create-daily")}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${activeTab === "create-daily" ? "text-indigo-500" : "text-gray-500 hover:text-gray-300"}`}
          >
            <RepeatIcon />
            <span className="text-[10px] font-semibold">Rotina</span>
          </button>

          <button
            onClick={() => setActiveTab("create-scheduled")}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${activeTab === "create-scheduled" ? "text-indigo-500" : "text-gray-500 hover:text-gray-300"}`}
          >
            <CalendarIcon />
            <span className="text-[10px] font-semibold">Agendar</span>
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${activeTab === "settings" ? "text-indigo-500" : "text-gray-500 hover:text-gray-300"}`}
          >
            <SettingsIcon />
            <span className="text-[10px] font-semibold">Ajustes</span>
          </button>
        </div>

        {/* Footer Branding */}
        <div className="flex justify-center py-1.5 bg-gray-950 border-t border-gray-800">
          <span className="text-[9px] text-gray-500 font-bold tracking-widest uppercase">
            MaxTasks
          </span>
        </div>
      </div>
    </div>
  );
}
