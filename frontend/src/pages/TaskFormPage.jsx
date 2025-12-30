import { Card, Input, Textarea, Label, Button } from "../components/ui";
import { useForm } from "react-hook-form";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { useTasks } from "../context/TareaContext";
import { FiArrowLeft, FiCheck, FiInfo } from "react-icons/fi";
import { motion } from "framer-motion";

function TaskFormPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();
  const navigate = useNavigate();
  const { createTask, updateTask, loadTask, errors: tasksErrors } = useTasks();
  const params = useParams();

  const onSubmit = handleSubmit(async (data) => {
    let task;
    if (!params.id) {
      task = await createTask(data);
    } else {
      task = await updateTask(params.id, data)
    }

    if (task) {
      navigate("/tasks");
    }
  });

  useEffect(() => {
    if (params.id) {
      loadTask(params.id).then((task) => {
        setValue("title", task.title);
        setValue("description", task.description);
      });
    }
  }, [params.id, setValue, loadTask]);

  return (
    <div className="py-20 flex justify-center items-center min-h-[calc(100vh-10rem)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl"
      >
        <Link
          to="/tasks"
          className="inline-flex items-center gap-3 text-gray-500 hover:text-white transition-colors mb-10 font-black text-xs uppercase tracking-widest group"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Volver al tablero
        </Link>

        <Card className="shadow-3xl border-white/5 p-10 md:p-14">
          <div className="mb-12 border-b border-white/5 pb-8">
            <h2 className="text-4xl font-black tracking-tighter text-white">
              {params.id ? "Editar Tarea" : "Nueva Iniciativa"}
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              {params.id ? "Actualiza los parámetros de tu actividad." : "Define los fundamentos de tu próximo gran objetivo."}
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-10">
            {tasksErrors.length > 0 && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex gap-3">
                <FiInfo className="text-red-400 mt-1 flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  {tasksErrors.map((error, i) => (
                    <p className="text-red-400 text-sm font-bold" key={i}>
                      {error}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <Label htmlFor="title" className="text-gray-400 text-xs font-black uppercase tracking-widest ml-1">Título de la actividad</Label>
              <Input
                id="title"
                type="text"
                placeholder="Ej: Análisis de mercado Q1"
                autoFocus
                {...register("title", { required: true })}
                className={errors.title ? "border-red-500/40" : ""}
              />
              {errors.title && (
                <span className="text-red-400 text-xs mt-2 block font-bold ml-1">
                  El título es obligatorio para el registro
                </span>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="description" className="text-gray-400 text-xs font-black uppercase tracking-widest ml-1">Descripción detallada</Label>
              <Textarea
                id="description"
                placeholder="Describe el flujo de trabajo y metas esperadas..."
                rows={5}
                {...register("description")}
              />
            </div>

            <Button className="w-full py-5 text-lg font-black tracking-wider uppercase mt-6">
              <FiCheck className="w-5 h-5" />
              {params.id ? "Confirmar Cambios" : "Propulsar Tarea"}
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}

export default TaskFormPage;