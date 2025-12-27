import Router from "express-promise-router";
import { login, register, logout, perfil } from "../controllers/auth.controller.js";
import { isAuth } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/login", login);

router.post("/register", register);

router.post("/logout", isAuth, logout);

router.get("/perfil", isAuth, perfil);

export default router;