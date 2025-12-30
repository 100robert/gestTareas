import { useEffect } from "react";
import TaskCard from "../components/tasks/TaskCard";
import { useTasks } from "../context/TareaContext";
import { Button } from "../components/ui";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiGrid, FiActivity } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

function TasksPage() {
  const { tasks, loadTasks } = useTasks();
  const navigate = useNavigate();

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  return (
    <div className="py-12 min-h-screen">
      {/* Header section Dashboard Style */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 px-2"
      >
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FiGrid className="text-indigo-400" />
            <span className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Dashboard</span>
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white">
            Panel de <span className="text-gradient-vibrant">Tareas</span>
          </h1>
          <p className="text-gray-400 mt-3 font-medium flex items-center gap-2">
            <FiActivity className="text-green-500" />
            Tienes <span className="text-white font-black">{tasks.length}</span> objetivos pendientes de completar.
          </p>
        </div>
        <Button
          onClick={() => navigate("/tasks/new")}
          className="flex items-center gap-3 px-8 py-4 shadow-xl"
        >
          <FiPlus className="w-5 h-5" />
          Nueva Tarea
        </Button>
      </motion.div>

      <AnimatePresence mode="popLayout">
        {tasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col justify-center items-center h-80 rounded-[3rem] bg-white/[0.02] border border-dashed border-white/10"
          >
            <div className="w-20 h-20 rounded-full bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-400 text-3xl">
              <FiGrid />
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">Tu tablero está despejado</h2>
            <p className="text-gray-500 font-medium mt-2">¿Qué tal si comenzamos un nuevo proyecto hoy?</p>
            <Button
              variant="secondary"
              onClick={() => navigate("/tasks/new")}
              className="mt-8 px-8"
            >
              Crear mi primera tarea
            </Button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {tasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <TaskCard task={task} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default TasksPage;