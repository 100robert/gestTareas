import { Routes, Route, Outlet } from "react-router-dom";
import { motion } from "framer-motion";

import { useAuth } from "./context/AuthContext";
import { TaskProvider } from "./context/TareaContext";

import Navbar from "./components/navbar/Navbar";
import { Container } from "./components/ui";
import { ProtectedRoute } from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import TasksPage from "./pages/TasksPage";
import TaskFormPage from "./pages/TaskFormPage";
import ProfilePage from "./pages/ProfilePage";
import NotFound from "./pages/NotFound";

function App() {
  const { isAuth, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-transparent border-t-cyan-400 rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white selection:bg-cyan-500/30 relative overflow-hidden">
      {/* Grid de fondo */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
               linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px),
               linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)
             `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Gradiente sutil en el fondo */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-cyan-900/5 via-transparent to-pink-900/5" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <Container>
          <Routes>
            <Route
              element={<ProtectedRoute isAllowed={!isAuth} redirectTo="/tasks" />}
            >
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            <Route
              element={<ProtectedRoute isAllowed={isAuth} redirectTo="/login" />}
            >
              <Route
                element={
                  <TaskProvider>
                    <Outlet />
                  </TaskProvider>
                }
              >
                <Route path="/tasks" element={<TasksPage />} />
                <Route path="/tasks/new" element={<TaskFormPage />} />
                <Route path="/tasks/:id/edit" element={<TaskFormPage />} />
              </Route>

              <Route path="/profile" element={<ProfilePage />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Container>
      </div>
    </div>
  );
}

export default App;