import { CheckIcon, TrashIcon } from "../icons";
import type { Task } from "../../hooks/useTasks";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string, isChecked: boolean) => void;
  onRemove: (id: string) => void;
}

export function TaskItem({ task, onToggle, onRemove }: TaskItemProps) {
  const isChecked = !!task.completedAt;

  return (
    <div
      id={`task-${task.id}`}
      className={`flex items-center justify-between p-2 rounded-xl border transition-all ${
        isChecked
          ? "bg-gray-800/40 border-gray-800/50"
          : "bg-gray-800 border-gray-700/50 shadow-sm"
      }`}
    >
      <div className="flex items-center gap-3 flex-1 overflow-hidden">
        <button
          onClick={() => onToggle(task.id, isChecked)}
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
            className={`text-sm font-semibold truncate transition-colors ${
              isChecked ? "text-gray-500 line-through" : "text-gray-100"
            }`}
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
        onClick={() => onRemove(task.id)}
        className="p-1.5 text-gray-500 hover:text-red-400 transition-colors rounded-full"
      >
        <TrashIcon />
      </button>
    </div>
  );
}
