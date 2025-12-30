import { Link } from "react-router-dom";
import { Card, Button } from "../components/ui";
import { motion } from "framer-motion";
import { FiHome, FiAlertCircle } from "react-icons/fi";

function NotFound() {
  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg"
      >
        <Card className="text-center p-12 md:p-20 shadow-3xl border-white/5">
          <div className="w-24 h-24 rounded-[2rem] bg-red-500/10 flex items-center justify-center text-5xl text-red-500 mx-auto mb-10 shadow-2xl">
            <FiAlertCircle />
          </div>
          <h1 className="text-7xl font-black text-white mb-4 tracking-tighter">404</h1>
          <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-widest">Dimensión Desconocida</h2>
          <p className="text-gray-500 font-medium mb-12 leading-relaxed">
            Parece que te has aventurado fuera de los límites de nuestro sistema sincronizado.
            El recurso que buscas ha sido deorbitado o nunca existió.
          </p>
          <Link to="/">
            <Button className="px-10 py-5 text-xl w-full flex items-center justify-center gap-3">
              <FiHome className="text-2xl" />
              Retornar a Base
            </Button>
          </Link>
        </Card>
      </motion.div>
    </div>
  );
}

export default NotFound;