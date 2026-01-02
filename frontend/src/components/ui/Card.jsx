import { motion } from "framer-motion";

// Tarjeta básica con glassmorphism
export function Card({ children, className = "", hover = true, ...props }) {
    return (
        <motion.div
            whileHover={hover ? { y: -4, scale: 1.02 } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`
        relative group
        backdrop-blur-xl bg-white/5 
        border border-white/10
        rounded-2xl overflow-hidden
        ${className}
      `}
            {...props}
        >
            {/* Borde brillante animado */}
            <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.3), transparent)",
                }}
                animate={{
                    x: ["-100%", "100%"],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            {/* Efecto de brillo en las esquinas */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Contenido */}
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}

// Tarjeta para tareas individuales
export function TaskCard({ children, className = "", completed = false, ...props }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`
        relative group cursor-pointer
        backdrop-blur-xl 
        ${completed
                    ? "bg-green-500/10 border-green-400/30"
                    : "bg-white/5 border-white/10"
                }
        border rounded-2xl overflow-hidden
        ${className}
      `}
            {...props}
        >
            {/* Línea superior de acento */}
            <div className={`absolute top-0 left-0 right-0 h-1 ${completed
                    ? "bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400"
                    : "bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400"
                }`} />

            {/* Efecto de hover con brillo */}
            <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: completed
                        ? "radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.15), transparent 70%)"
                        : "radial-gradient(circle at 50% 0%, rgba(6, 182, 212, 0.15), transparent 70%)",
                }}
            />

            {/* Partículas decorativas */}
            <div className="absolute top-2 right-2 w-1 h-1 bg-cyan-400 rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-4 right-4 w-1 h-1 bg-purple-400 rounded-full opacity-30 group-hover:opacity-100 transition-opacity" />

            {/* Contenido */}
            <div className="relative z-10">{children}</div>

            {/* Sombra de profundidad */}
            <div className="absolute inset-0 shadow-xl shadow-black/50 -z-10" />
        </motion.div>
    );
}

// Tarjeta destacada (para elementos principales)
export function FeatureCard({ children, className = "", icon, title, ...props }) {
    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`
        relative group
        backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5
        border border-white/20
        rounded-3xl overflow-hidden
        ${className}
      `}
            {...props}
        >
            {/* Fondo con gradiente animado */}
            <motion.div
                animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    repeatType: "reverse",
                }}
                className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(168, 85, 247, 0.2))",
                    backgroundSize: "200% 200%",
                }}
            />

            {/* Iconos circulares flotantes en las esquinas */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-8 -right-8 w-32 h-32 border border-cyan-400/20 rounded-full"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-8 -left-8 w-32 h-32 border border-purple-400/20 rounded-full"
            />

            {/* Contenido */}
            <div className="relative z-10 p-8">
                {icon && (
                    <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        className="mb-4 w-16 h-16 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-cyan-500/50"
                    >
                        {icon}
                    </motion.div>
                )}

                {title && (
                    <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        {title}
                    </h3>
                )}

                {children}
            </div>

            {/* Borde brillante inferior */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
    );
}

// Tarjeta de estadísticas
export function StatCard({ value, label, icon, trend, className = "", ...props }) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            className={`
        relative
        backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5
        border border-white/10
        rounded-2xl p-6 overflow-hidden
        ${className}
      `}
            {...props}
        >
            {/* Fondo decorativo */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-full blur-2xl" />

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    {icon && (
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-xl flex items-center justify-center text-cyan-400 text-xl border border-cyan-400/20">
                            {icon}
                        </div>
                    )}
                    {trend && (
                        <span className={`text-sm font-medium ${trend > 0 ? "text-green-400" : "text-red-400"
                            }`}>
                            {trend > 0 ? "+" : ""}{trend}%
                        </span>
                    )}
                </div>

                <div className="text-3xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent mb-1">
                    {value}
                </div>

                <div className="text-sm text-gray-400">
                    {label}
                </div>
            </div>

            {/* Línea decorativa */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400/0 via-cyan-400/50 to-cyan-400/0" />
        </motion.div>
    );
}

export default Card;