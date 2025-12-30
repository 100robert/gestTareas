import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiCalendar, FiShield, FiSettings, FiStar } from "react-icons/fi";

function ProfilePage() {
  const { user } = useAuth();

  const infoItems = [
    { label: "Nombre", value: user.name, icon: <FiUser className="text-blue-400" /> },
    { label: "Email", value: user.email, icon: <FiMail className="text-indigo-400" /> },
    { label: "Miembro", value: "Diciembre 2025", icon: <FiCalendar className="text-purple-400" /> },
    { label: "Suscripción", value: "Premium Pro", icon: <FiStar className="text-pink-400" /> },
  ];

  return (
    <div className="py-20 max-w-5xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-12"
      >
        {/* Profile Card Elevated */}
        <div className="relative group rounded-[3rem] overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-indigo-600/20 via-purple-600/10 to-transparent backdrop-blur-3xl -z-10" />
          <div className="absolute inset-0 border border-white/5 rounded-[3rem] -z-10" />

          <div className="p-10 md:p-16 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <img
                src={user.gravatar}
                alt={user.name}
                className="w-40 h-40 relative z-10 rounded-[2.5rem] border-4 border-white/10 shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 border-4 border-[#020202] rounded-2xl shadow-xl z-20 flex items-center justify-center">
                <FiShield className="text-white text-xs" />
              </div>
            </div>

            <div className="flex-1">
              <h1 className="text-5xl font-black text-white mb-3 tracking-tighter">{user.name}</h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
                <span className="px-4 py-1.5 bg-white/[0.03] border border-white/10 rounded-xl text-[10px] text-indigo-300 font-black uppercase tracking-widest">Master User</span>
                <span className="px-4 py-1.5 bg-white/[0.03] border border-white/10 rounded-xl text-[10px] text-purple-300 font-black uppercase tracking-widest">Early Adopter</span>
              </div>
              <p className="text-gray-500 font-medium max-w-md leading-relaxed">
                Gestionando proyectos de alto impacto desde 2025. Tu tablero personal está optimizado para el máximo rendimiento.
              </p>
            </div>

            <button className="p-5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 rounded-[1.5rem] transition-all group">
              <FiSettings className="text-2xl text-gray-400 group-hover:rotate-90 transition-transform duration-700" />
            </button>
          </div>
        </div>

        {/* Info Grid Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoItems.map((item, i) => (
            <Card key={i} className="group hover:bg-white/[0.05] transition-all p-8 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-white/[0.03] flex items-center justify-center text-2xl mb-6 shadow-inner group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{item.label}</p>
              <p className="text-white font-black text-lg tracking-tight">{item.value}</p>
            </Card>
          ))}
        </div>

        {/* Stats Placeholder Tile */}
        <Card className="p-16 text-center border-dashed border-white/10 bg-transparent">
          <div className="max-w-xl mx-auto">
            <h3 className="text-2xl font-black mb-4">Métricas de Productividad</h3>
            <p className="text-gray-500 font-medium leading-relaxed">
              Estamos procesando tus datos de los últimos 30 días. Muy pronto podrás ver gráficos avanzados de tu rendimiento y distribución de tareas.
            </p>
            <div className="mt-8 flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-10 h-2 rounded-full bg-white/5" />)}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

export default ProfilePage;