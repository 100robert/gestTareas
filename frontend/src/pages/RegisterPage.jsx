import { Button, Card, Input, Label } from "../components/ui";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiLock, FiUserPlus, FiAlertCircle } from "react-icons/fi";

function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { signup, errors: signupErrors } = useAuth();
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async (data) => {
    const user = await signup(data);
    if (user) navigate("/tasks");
  });

  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[480px]"
      >
        <Card className="shadow-2xl">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-linear-to-br from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,0.3)] mx-auto mb-8">
              <FiUserPlus className="text-white text-4xl" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-3">Registrarse</h1>
            <p className="text-gray-500 font-medium tracking-wide text-sm uppercase">Crea tu identidad digital</p>
          </div>

          {signupErrors && signupErrors.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 mb-8 flex items-start gap-4"
            >
              <FiAlertCircle className="text-red-400 mt-1 flex-shrink-0 text-xl" />
              <div className="flex flex-col gap-1">
                {signupErrors.map((err, i) => (
                  <p key={i} className="text-red-400 text-sm font-bold">{err}</p>
                ))}
              </div>
            </motion.div>
          )}

          <form onSubmit={onSubmit} className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-gray-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 ml-1">
                <FiUser /> Nombre Completo
              </Label>
              <Input
                id="name"
                placeholder="Ej: John Doe"
                {...register("name", { required: "El nombre es obligatorio" })}
                className={errors.name ? "border-red-500/40" : ""}
              />
              {errors.name && (
                <p className="text-red-400 text-xs font-bold ml-1">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="email" className="text-gray-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 ml-1">
                <FiMail /> Correo Electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="correo@ejemplo.com"
                {...register("email", { required: "El correo es obligatorio" })}
                className={errors.email ? "border-red-500/40" : ""}
              />
              {errors.email && (
                <p className="text-red-400 text-xs font-bold ml-1">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="password" title="Contraseña" className="text-gray-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 ml-1">
                <FiLock /> Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register("password", {
                  required: "La contraseña es obligatoria",
                  minLength: { value: 6, message: "Mínimo 6 caracteres" }
                })}
                className={errors.password ? "border-red-500/40" : ""}
              />
              {errors.password && (
                <p className="text-red-400 text-xs font-bold ml-1">{errors.password.message}</p>
              )}
            </div>

            <Button className="w-full py-5 text-lg font-black tracking-wider uppercase shadow-pink-500/20 mt-4">
              Crear Cuenta
            </Button>

            <div className="pt-8 border-t border-white/5 text-center">
              <p className="text-gray-500 text-sm font-medium">
                ¿Ya eres usuario?{" "}
                <Link to="/login" className="text-indigo-400 font-black hover:text-indigo-300 transition-colors underline-offset-4 hover:underline">
                  Iniciar sesión
                </Link>
              </p>
            </div>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}

export default RegisterPage;