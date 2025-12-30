import { Link, useLocation } from "react-router-dom";
import { publicRoutes, privateRoutes } from "./navigation";
import { Container } from "../ui";
import { useAuth } from "../../context/AuthContext";
import { twMerge } from "tailwind-merge";
import { BiLogOut } from "react-icons/bi";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const location = useLocation();
  const { isAuth, signout, user } = useAuth();

  return (
    <nav className="sticky top-0 z-[60] w-full px-4 pt-4 pb-0 pointer-events-none">
      <Container className="max-w-7xl mx-auto pointer-events-auto">
        <div className="glass-morphism rounded-[2rem] px-6 py-4 flex justify-between items-center shadow-2xl">
          <Link to="/" className="flex items-center gap-x-3 group">
            <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-purple-700 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)] group-hover:scale-110 transition-transform duration-500">
              <span className="text-white font-black text-xl">G</span>
            </div>
            <h1 className="font-black text-2xl tracking-tighter text-white hidden sm:block">GESTAREAS</h1>
          </Link>

          <ul className="flex items-center gap-x-1 sm:gap-x-2">
            {isAuth ? (
              <>
                {privateRoutes.map(({ path, name, icon }) => (
                  <li key={path}>
                    <Link
                      to={path}
                      className={twMerge(
                        "relative text-gray-400 flex items-center px-4 py-2.5 gap-x-2 rounded-2xl transition-all duration-300 hover:text-white hover:bg-white/[0.03]",
                        location.pathname === path && "text-white bg-white/[0.05] shadow-inner"
                      )}
                    >
                      <span className="text-lg">{icon}</span>
                      <span className="hidden md:block font-black text-xs uppercase tracking-widest">{name}</span>
                      {location.pathname === path && (
                        <motion.div
                          layoutId="nav-active"
                          className="absolute bottom-1 bg-indigo-500 h-1 w-6 rounded-full left-1/2 -translate-x-1/2"
                        />
                      )}
                    </Link>
                  </li>
                ))}

                <li className="h-6 w-px bg-white/10 mx-2 hidden md:block" />

                <li
                  className="text-gray-400 flex items-center px-4 py-2.5 gap-x-2 hover:text-red-400 hover:bg-red-500/10 rounded-2xl cursor-pointer transition-all duration-300"
                  onClick={() => signout()}
                >
                  <BiLogOut className="text-lg" />
                  <span className="hidden md:block font-black text-xs uppercase tracking-widest">Salir</span>
                </li>

                <li className="flex gap-x-4 items-center ml-2 sm:ml-4 pl-4 border-l border-white/5">
                  <div className="flex flex-col items-end hidden lg:flex">
                    <span className="text-xs font-black text-white leading-tight uppercase tracking-tighter">{user.name}</span>
                    <span className="text-[9px] text-indigo-400 font-black uppercase tracking-[0.2em]">Verified</span>
                  </div>
                  <div className="relative">
                    <img
                      src={user.gravatar}
                      alt={user.name}
                      className="h-10 w-10 rounded-2xl border border-white/10 shadow-xl"
                    />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-black rounded-full" />
                  </div>
                </li>
              </>
            ) : (
              <>
                {publicRoutes.map(({ path, name }) => (
                  <li key={path}>
                    <Link
                      to={path}
                      className={twMerge(
                        "text-gray-400 px-5 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:text-white hover:bg-white/[0.03]",
                        location.pathname === path && "text-white bg-white/[0.05]"
                      )}
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </>
            )}
          </ul>
        </div>
      </Container>
    </nav>
  );
}

export default Navbar;