import express from "express";
import morgan from "morgan";
import tareasRoutes from "./routers/tareas.routes.js";
import authRoutes from "./routers/auth.routes.js";
import cookieParser from "cookie-parser";

const app = express();

// Middlewares
app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/api", tareasRoutes);
app.use("/api", authRoutes);

app.get("/", (req, res) =>
  res.json({ message: "bienvenido 😎 tu primer API" })
);

//manejo de errores
app.use((err, req, res, next) => {
  res.status(500).json({
    status: "error",
    message: err.message
  });
});

export default app;
