import { motion } from "framer-motion";

export function Button({ children, className, variant = "primary", ...props }) {
  const variants = {
    primary: "bg-linear-to-br from-indigo-500 via-purple-600 to-pink-500 hover:scale-[1.03] shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]",
    secondary: "bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20",
    danger: "bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 hover:text-red-300",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`relative inline-flex items-center justify-center gap-x-2 rounded-2xl px-3 py-2 text-sm font-bold text-white 
                 backdrop-blur-md transition-all duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;