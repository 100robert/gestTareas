import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { isAuth, signout, user } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const publicLinks = [
    { path: "/", label: "INICIO" },
    { path: "/about", label: "ACERCA" },
  ];

  const privateLinks = [
    { path: "/tasks", label: "TAREAS" },
    { path: "/tasks/new", label: "CREAR" },
    { path: "/profile", label: "PERFIL" },
  ];

  const links = isAuth ? privateLinks : publicLinks;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="relative z-50"
    >
      <div className="glass-morphism border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to={isAuth ? "/tasks" : "/"}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold tracking-wider"
              >
                <span className="text-neon-cyan">TASK</span>
                <span className="text-white">FLOW</span>
              </motion.div>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <Link key={link.path} to={link.path}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className={`text-sm font-medium tracking-widest transition-all ${isActive(link.path)
                      ? "text-neon-cyan"
                      : "text-gray-400 hover:text-white"
                      }`}
                  >
                    {link.label}
                    {isActive(link.path) && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="h-0.5 bg-cyan-400 mt-1"
                      />
                    )}
                  </motion.div>
                </Link>
              ))}

              {isAuth ? (
                <>
                  <Link to="/login">
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: "rgba(255, 255, 255, 0.05)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={signout}
                      className="px-5 py-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:border-white/20 tracking-widest transition-all"
                    >
                      CERRAR SESIÓN
                    </motion.button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: "rgba(255, 255, 255, 0.05)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="px-5 py-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:border-white/20 tracking-widest transition-all"
                    >
                      INICIAR SESIÓN
                    </motion.button>
                  </Link>
                  <Link to="/register">
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: "rgba(0, 212, 255, 0.1)",
                        boxShadow: "0 0 20px rgba(0, 212, 255, 0.3)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2 backdrop-blur-xl bg-cyan-400/10 border border-cyan-400/30 rounded-lg text-neon-cyan text-sm font-medium tracking-widest hover:border-cyan-400/50 transition-all"
                    >
                      REGISTRARSE
                    </motion.button>
                  </Link>
                </>
              )}
            </div>

            {/* Menu Icon (Mobile) */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="md:hidden text-cyan-400"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;