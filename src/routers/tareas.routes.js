import  Router  from "express-promise-router";
import { getTodasTareas, getTarea, createTarea, updateTarea, deleteTarea } from "../controllers/tareas.controller.js";
import { isAuth } from "../middlewares/auth.middleware.js";

const router = Router();


router.get("/tareas", isAuth, getTodasTareas);

router.get("/tareas/:id", isAuth, getTarea);

router.post("/tareas", isAuth, createTarea);

router.put("/tareas/:id", isAuth, updateTarea);
router.delete("/tareas/:id", isAuth, deleteTarea);


export default router;