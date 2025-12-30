import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../components/ui";
import { FiCheckCircle, FiZap, FiShield, FiLayout, FiArrowRight } from "react-icons/fi";

function HomePage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="py-20 flex flex-col items-center">
      {/* Hero Section */}
      <section className="text-center mb-32 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-3xl">
            <span className="text-xs font-black tracking-[0.2em] text-indigo-400 uppercase">Productividad 2.0</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1] text-white">
            Domina tu tiempo con <br />
            <span className="text-gradient-vibrant">Elegancia Digital</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            La plataforma definitiva para mentes creativas. Organiza, prioriza y conquista tus objetivos en un entorno diseñado para la excelencia.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/register">
              <Button className="px-10 py-5 text-lg group">
                Empezar Ahora
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary" className="px-10 py-5 text-lg">
                Explorar Features
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Grid de Features Estilo Vidrio Flotante */}
      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl px-4"
      >
        {[
          { title: "Dashboard Inmersivo", icon: <FiLayout />, color: "text-blue-400", desc: "Interfaz diseñada para eliminar distracciones." },
          { title: "Rendimiento Neón", icon: <FiZap />, color: "text-indigo-400", desc: "Velocidad extrema en cada interacción." },
          { title: "Seguridad Total", icon: <FiShield />, color: "text-purple-400", desc: "Encriptación de grado militar para tus datos." },
          { title: "Metas Claras", icon: <FiCheckCircle />, color: "text-pink-400", desc: "Visualiza tu progreso de forma automática." }
        ].map((f, i) => (
          <motion.div
            key={i}
            variants={item}
            className="group relative p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl hover:bg-white/[0.05] hover:border-white/10 transition-all duration-500"
          >
            <div className={`w-14 h-14 rounded-2xl bg-white/[0.03] flex items-center justify-center text-2xl ${f.color} mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500`}>
              {f.icon}
            </div>
            <h3 className="text-xl font-black text-white mb-3 tracking-tight">{f.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-medium">{f.desc}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Call To Action Glass Panel */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mt-40 w-full max-w-5xl px-4"
      >
        <div className="relative p-12 md:p-20 rounded-[3rem] overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-indigo-600/10 via-purple-600/10 to-transparent backdrop-blur-3xl -z-10" />
          <div className="absolute inset-0 border border-white/5 rounded-[3rem] -z-10" />

          <div className="text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">¿Preparado para el siguiente nivel?</h2>
            <p className="text-gray-400 mb-10 max-w-xl mx-auto text-lg">
              Únete hoy y experimenta por qué los profesionales eligen GESTAREAS.
            </p>
            <Link to="/register">
              <Button className="px-12 py-5 text-xl">Crear Cuenta Gratis</Button>
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default HomePage;