import { Card } from "../components/ui";
import { motion } from "framer-motion";
import { FiCode, FiUsers, FiCpu, FiGlobe, FiTarget } from "react-icons/fi";

function AboutPage() {
  const values = [
    { title: "Innovación", icon: <FiCpu />, color: "text-blue-400", desc: "Soluciones de vanguardia." },
    { title: "Comunidad", icon: <FiUsers />, color: "text-indigo-400", desc: "El centro de nuestra visión." },
    { title: "Calidad", icon: <FiCode />, color: "text-purple-400", desc: "Código limpio y eficiente." },
    { title: "Alcance", icon: <FiGlobe />, color: "text-pink-400", desc: "Conexión global sin límites." }
  ];

  return (
    <div className="py-20 max-w-6xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-32"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/[0.03] border border-white/10 mb-8">
          <FiTarget className="text-indigo-400" />
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Nuestra Trayectoria</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-black mb-8 tracking-tighter text-white">
          Arquitectos del <br />
          <span className="text-gradient-vibrant">Futuro Digital</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-medium">
          Combinamos arte y algoritmo para redefinir cómo interactuamos con la tecnología.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-40 px-4">
        <div className="space-y-8">
          <h2 className="text-4xl font-black text-white tracking-tight">Potencializando el Talento Humano</h2>
          <p className="text-gray-500 text-lg leading-relaxed font-medium">
            No solo construimos software, diseñamos experiencias que empoderan a profesionales y equipos a alcanzar su máximo rendimiento.
          </p>
          <div className="space-y-4">
            {[
              { label: "Diseño Basado en Datos", weight: "80%" },
              { label: "Optimización de Flujos", weight: "95%" },
              { label: "Satisfacción del Usuario", weight: "100%" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-black uppercase tracking-widest text-gray-400">
                  <span>{stat.label}</span>
                  <span>{stat.weight}</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: stat.weight }}
                    className="h-full bg-linear-to-r from-indigo-500 to-purple-600"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {values.map((v, i) => (
            <Card key={i} className="p-8 group hover:-translate-y-3 transition-all duration-500">
              <div className={`text-3xl ${v.color} mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500`}>
                {v.icon}
              </div>
              <h3 className="font-black text-white mb-2 tracking-tight">{v.title}</h3>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{v.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      <Card className="relative overflow-hidden p-16 md:p-24 text-center border-white/5 bg-transparent">
        <div className="absolute inset-0 bg-linear-to-r from-indigo-600/10 via-purple-600/10 to-transparent -z-10" />
        <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter text-white">Líderes en Innovación UI/UX</h2>
        <p className="text-gray-500 mb-12 max-w-2xl mx-auto font-medium text-lg">
          Cada píxel está cuidadosamente posicionado para crear una armonía perfecta entre funcionalidad y estética.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {["React 19", "Framer Motion", "Tailwind 4", "Vite 6"].map(tech => (
            <span key={tech} className="px-5 py-2 rounded-[1rem] bg-white/[0.03] border border-white/10 text-[10px] font-black uppercase tracking-tighter text-gray-400">
              {tech}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default AboutPage;