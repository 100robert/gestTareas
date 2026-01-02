import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-7xl md:text-8xl font-bold mb-8 tracking-tighter"
            >
              EL<br />
              <span className="text-neon-cyan">FUTURO</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-400 text-lg mb-8 max-w-md"
            >
              Gestiona tus tareas en un centro de control potenciado por HYPERAI
              utilizando automatización impulsada por IA.
              Tu productividad ahora es sin esfuerzo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link to="/register">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 212, 255, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border border-white/20 text-white text-sm font-medium tracking-widest hover:border-cyan-400/50 transition-all"
                >
                  Comencemos
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[400px] hidden lg:block"
          >
            {/* Línea neón horizontal */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              style={{ boxShadow: "0 0 20px rgba(0, 212, 255, 0.8)" }}
            />

            {/* Elemento decorativo circular */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 border border-cyan-400/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 border border-pink-400/20 rounded-full"
            />
          </motion.div>
        </div>

        {/* Bottom Cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20"
        >
          {/* NUESTRA MISIÓN Card */}
          <div className="glass-morphism p-8 group hover:border-cyan-400/30 transition-all">
            <h3 className="text-xs font-bold tracking-[0.3em] text-cyan-400 mb-4">
              NUESTRA MISIÓN
            </h3>
            <p className="text-gray-400 text-sm">
              Hacer que la gestión de tareas sea simple y eficiente mediante la automatización
              impulsada por IA. Creemos que la productividad debe ser sin esfuerzo e intuitiva.
            </p>
          </div>

          {/* NUESTRA VISIÓN Card */}
          <div className="glass-morphism p-8 group hover:border-pink-400/30 transition-all">
            <h3 className="text-xs font-bold tracking-[0.3em] text-pink-400 mb-4">
              NUESTRA VISIÓN
            </h3>
            <p className="text-gray-400 text-sm">
              Revolucionar la forma en que las personas organizan sus vidas, creando un mundo donde
              todos puedan enfocarse en lo que realmente importa mientras la IA se encarga del resto.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default HomePage;