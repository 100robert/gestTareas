import { Routes, Route, Outlet } from "react-router-dom";
import { motion } from "framer-motion";

import { useAuth } from "./context/AuthContext";
import { TaskProvider } from "./context/TareaContext";

import Navbar from "./components/navbar/Navbar";
import { Card, Container } from "./components/ui"; // Cambiamos: usamos Card como contenedor principal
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
      <div className="min-h-screen bg-[#0f0a1a] flex items-center justify-center">
        <h1 className="text-3xl font-bold text-white/80">Cargando...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-indigo-500/30">
      {/* Fondo con Orbes Vibrantes (Tendencia 2025-2026) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -80, 0],
            y: [0, 120, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] -right-[5%] w-[45%] h-[45%] rounded-full bg-purple-600/20 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, 150, 0],
            y: [0, -100, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[5%] left-[10%] w-[40%] h-[40%] rounded-full bg-blue-600/15 blur-[110px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[15%] w-[35%] h-[35%] rounded-full bg-pink-600/15 blur-[90px]"
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar /> {/* Asegúrate de que tu Navbar también use glassmorphism */}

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