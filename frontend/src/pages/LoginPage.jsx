import { Card, Input, Button, Label } from "../components/ui";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiLogIn, FiAlertCircle } from "react-icons/fi";

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { signin, errors: loginErrors } = useAuth();
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async (data) => {
    const user = await signin(data);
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
            <div className="w-20 h-20 bg-linear-to-br from-indigo-500 to-purple-700 rounded-3xl flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.4)] mx-auto mb-8">
              <FiLogIn className="text-white text-4xl" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-3">Ingresar</h1>
            <p className="text-gray-500 font-medium tracking-wide text-sm uppercase">Bienvenido de nuevo a la élite</p>
          </div>

          {loginErrors && loginErrors.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 mb-8 flex items-start gap-4"
            >
              <FiAlertCircle className="text-red-400 mt-1 flex-shrink-0 text-xl" />
              <div className="flex flex-col gap-1">
                {loginErrors.map((err, i) => (
                  <p key={i} className="text-red-400 text-sm font-bold">{err}</p>
                ))}
              </div>
            </motion.div>
          )}

          <form onSubmit={onSubmit} className="space-y-8">
            <div className="space-y-3">
              <Label htmlFor="email" className="text-gray-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 ml-1">
                <FiMail /> Correo Electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="nombre@ejemplo.com"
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
                {...register("password", { required: "La contraseña es obligatoria" })}
                className={errors.password ? "border-red-500/40" : ""}
              />
              {errors.password && (
                <p className="text-red-400 text-xs font-bold ml-1">{errors.password.message}</p>
              )}
            </div>

            <Button className="w-full py-5 text-lg font-black tracking-wider uppercase shadow-indigo-500/25">
              Acceder al Sistema
            </Button>

            <div className="pt-8 border-t border-white/5 text-center">
              <p className="text-gray-500 text-sm font-medium">
                ¿No tienes cuenta aún?{" "}
                <Link to="/register" className="text-indigo-400 font-black hover:text-indigo-300 transition-colors underline-offset-4 hover:underline">
                  Registrarse
                </Link>
              </p>
            </div>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}

export default LoginPage;