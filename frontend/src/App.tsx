import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { HomeView } from "./views/HomeView";
import {
  CreateRoutineView,
  CreateScheduledView,
} from "./views/CreateTaskView";
import { SettingsView } from "./views/SettingsView";
import { BottomNav } from "./components/layout/BottomNav";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LoginView } from "./views/LoginView";
import { RegisterView } from "./views/RegisterView";

function AppLayout() {
  const { isAuthenticated } = useAuth();
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-gray-900 relative">
      <Routes>
        <Route path="/login" element={<LoginView />} />
        <Route path="/register" element={<RegisterView />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<HomeView />} />
          <Route path="/create-daily" element={<CreateRoutineView />} />
          <Route path="/create-scheduled" element={<CreateScheduledView />} />
          <Route path="/settings" element={<SettingsView />} />
        </Route>
      </Routes>

      {/* Global Navigation - Only show if authenticated */}
      {isAuthenticated && <BottomNav />}

      {/* Notifications */}
      <Toaster theme="dark" position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}
