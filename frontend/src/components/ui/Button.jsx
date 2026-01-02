import { motion } from "framer-motion";

// Botón principal con efecto neón
export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  loading = false,
  ...props
}) {
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-cyan-400/50 hover:from-cyan-400 hover:to-purple-500 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/60",
    secondary: "bg-white/5 text-white border-white/20 hover:bg-white/10 hover:border-white/30",
    danger: "bg-gradient-to-r from-red-500 to-pink-600 text-white border-red-400/50 hover:from-red-400 hover:to-pink-500 shadow-lg shadow-red-500/50 hover:shadow-red-400/60",
    success: "bg-gradient-to-r from-green-500 to-emerald-600 text-white border-green-400/50 hover:from-green-400 hover:to-emerald-500 shadow-lg shadow-green-500/50 hover:shadow-green-400/60",
    ghost: "bg-transparent text-cyan-400 border-cyan-400/30 hover:bg-cyan-400/10 hover:border-cyan-400/50",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative overflow-hidden
        backdrop-blur-sm border rounded-xl
        font-semibold transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {/* Efecto de brillo animado */}
      {variant === "primary" && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}

      {/* Contenido */}
      <span className="relative z-10 flex items-center gap-2">
        {loading ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
          />
        ) : icon ? (
          <span>{icon}</span>
        ) : null}
        {children}
      </span>
    </motion.button>
  );
}

// Botón con icono circular (para acciones rápidas)
export function IconButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const variants = {
    primary: "bg-gradient-to-br from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/60",
    secondary: "bg-white/10 text-white hover:bg-white/20",
    danger: "bg-gradient-to-br from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/50 hover:shadow-red-400/60",
    ghost: "bg-transparent text-cyan-400 border border-cyan-400/30 hover:bg-cyan-400/10",
  };

  const sizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      className={`
        relative overflow-hidden
        backdrop-blur-sm rounded-xl
        flex items-center justify-center
        transition-all duration-300
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
}

// Botón flotante de acción (FAB)
export function FloatingButton({
  children,
  onClick,
  className = "",
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: 90 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`
        fixed bottom-8 right-8 z-40
        w-16 h-16 rounded-full
        bg-gradient-to-br from-cyan-500 to-purple-600
        text-white text-2xl
        shadow-2xl shadow-cyan-500/50
        flex items-center justify-center
        backdrop-blur-sm border border-cyan-400/30
        hover:shadow-cyan-400/70
        transition-all duration-300
        ${className}
      `}
      {...props}
    >
      {/* Anillos animados */}
      <motion.div
        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 border-2 border-cyan-400 rounded-full"
      />
      <motion.div
        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
        transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
        className="absolute inset-0 border-2 border-purple-400 rounded-full"
      />

      {/* Icono */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

// Grupo de botones segmentados
export function ButtonGroup({ buttons, active, onChange, className = "" }) {
  return (
    <div className={`inline-flex backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-1 ${className}`}>
      {buttons.map((button, index) => (
        <motion.button
          key={button.value}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChange(button.value)}
          className="relative px-6 py-2 rounded-lg text-sm font-medium transition-all"
        >
          {active === button.value && (
            <motion.div
              layoutId="button-group-indicator"
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 rounded-lg border border-cyan-400/30"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className={`relative z-10 ${active === button.value ? "text-cyan-400" : "text-gray-400"
            }`}>
            {button.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}

// Botón con efecto de carga
export function LoadingButton({
  children,
  loading = false,
  loadingText = "Cargando...",
  ...props
}) {
  return (
    <Button loading={loading} {...props}>
      {loading ? loadingText : children}
    </Button>
  );
}

export default Button;