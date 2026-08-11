import { useState, useEffect, useRef } from "react";
import { useTasks } from "../hooks/useTasks";
import { getTodayString } from "../utils/dateUtils";
import { CalendarIcon } from "../components/icons";
import { DateCarousel } from "../components/tasks/DateCarousel";
import type { DateCarouselHandle } from "../components/tasks/DateCarousel";
import { TaskItem } from "../components/tasks/TaskItem";
import { useAuth } from "../contexts/AuthContext";

export function HomeView() {
  const { logout } = useAuth();
  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const { tasks, isLoaded, toggleTask, removeTask } = useTasks(selectedDate);
  const [isTodayVisible, setIsTodayVisible] = useState(true);
  
  const carouselRef = useRef<DateCarouselHandle>(null);

  const todayStr = getTodayString();

  // Scroll to the next upcoming task for today
  useEffect(() => {
    if (isLoaded && selectedDate === todayStr) {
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

        let targetTask = sortedTasks.find(
          (t) => t.time && t.time >= currentTimeStr
        );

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
  }, [isLoaded, selectedDate, tasks, todayStr]);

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
          <div className="flex items-center gap-2">
            {!isTodayVisible && (
              <button
                onClick={() => {
                  setSelectedDate(todayStr);
                  carouselRef.current?.scrollToToday();
                }}
                className="text-sm font-semibold bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full active:scale-95 transition-transform"
              >
                Hoje
              </button>
            )}
            <button
              onClick={logout}
              className="text-sm font-semibold bg-gray-800 text-gray-400 hover:text-white px-3 py-1 rounded-full active:scale-95 transition-all"
            >
              Sair
            </button>
          </div>
        </div>

        <DateCarousel
          ref={carouselRef}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onVisibilityChange={setIsTodayVisible}
        />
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
            {sortedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onRemove={removeTask}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
