import { useNavigate } from "react-router-dom";
import { useTasks } from "../../context/TareaContext";
import { Card } from "../ui";
import { FiEdit3, FiTrash2, FiCalendar, FiClock, FiCheckSquare } from "react-icons/fi";
import { motion } from "framer-motion";

function TaskCard({ task }) {
  const { deleteTask } = useTasks();
  const navigate = useNavigate();

  const date = new Date(task.created_at || Date.now());
  const formattedDate = date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short'
  });

  return (
    <Card
      className="group relative flex flex-col h-full hover:bg-white/[0.05] border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden"
    >
      {/* Indicador de estado neon lateral */}
      <div className="absolute top-0 left-0 w-1 h-full bg-linear-to-b from-indigo-500 to-purple-600 opacity-50 group-hover:opacity-100 transition-opacity" />

      <div className="relative z-10 flex-1">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
            <FiCheckSquare className="w-5 h-5" />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/tasks/${task.id}/edit`)}
              className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] text-gray-400 hover:text-white transition-all"
            >
              <FiEdit3 className="w-4 h-4" />
            </button>
            <button
              onClick={async () => {
                if (window.confirm("¿Seguro que deseas eliminar esta tarea?")) {
                  deleteTask(task.id);
                }
              }}
              className="p-2.5 rounded-xl bg-red-500/5 hover:bg-red-500/15 text-red-500/70 hover:text-red-400 transition-all"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors line-clamp-2 leading-tight mb-3">
          {task.title}
        </h2>

        <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3">
          {task.description || "Sin detalles adicionales para esta actividad."}
        </p>
      </div>

      <div className="relative z-10 pt-6 mt-auto border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-zinc-500">
          <FiCalendar className="w-4 h-4" />
          <span className="text-[10px] uppercase font-black tracking-widest">{formattedDate}</span>
        </div>
        <div className="flex items-center gap-2 text-green-500/80">
          <FiClock className="w-4 h-4" />
          <span className="text-[10px] uppercase font-black tracking-widest">Activa</span>
        </div>
      </div>
    </Card>
  );
}

export default TaskCard;