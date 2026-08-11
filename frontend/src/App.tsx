import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { HomeView } from "./views/HomeView";
import {
  CreateRoutineView,
  CreateScheduledView,
} from "./views/CreateTaskView";
import { SettingsView } from "./views/SettingsView";
import { BottomNav } from "./components/layout/BottomNav";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col h-screen max-w-md mx-auto bg-gray-900 relative">
        {/* Router Views */}
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/create-daily" element={<CreateRoutineView />} />
          <Route path="/create-scheduled" element={<CreateScheduledView />} />
          <Route path="/settings" element={<SettingsView />} />
        </Routes>

        {/* Global Navigation */}
        <BottomNav />

        {/* Notifications */}
        <Toaster theme="dark" position="top-center" />
      </div>
    </BrowserRouter>
  );
}
