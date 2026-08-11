import { NavLink } from "react-router-dom";
import { HomeIcon, RepeatIcon, CalendarIcon, SettingsIcon } from "../icons";

export function BottomNav() {
  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
      isActive ? "text-indigo-500" : "text-gray-500 hover:text-gray-300"
    }`;

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-gray-800/90 backdrop-blur-md border-t border-gray-700/50 pb-safe">
      <div className="flex justify-around items-center h-16">
        <NavLink to="/" className={getNavClass} end>
          <HomeIcon />
          <span className="text-[10px] font-semibold">Início</span>
        </NavLink>

        <NavLink to="/create-daily" className={getNavClass}>
          <RepeatIcon />
          <span className="text-[10px] font-semibold">Rotina</span>
        </NavLink>

        <NavLink to="/create-scheduled" className={getNavClass}>
          <CalendarIcon />
          <span className="text-[10px] font-semibold">Agendar</span>
        </NavLink>

        <NavLink to="/settings" className={getNavClass}>
          <SettingsIcon />
          <span className="text-[10px] font-semibold">Ajustes</span>
        </NavLink>
      </div>

      <div className="flex justify-center py-1.5 bg-gray-950 border-t border-gray-800">
        <span className="text-[9px] text-gray-500 font-bold tracking-widest uppercase">
          MaxTasks
        </span>
      </div>
    </div>
  );
}
