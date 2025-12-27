import pool from "../db.js";
import pg from "../db.js";


export const getTodasTareas = async (req, res, next) => {
    console.log(req.userId);
    const resultado = await pool.query("SELECT * FROM tareas WHERE usuario_id = $1", [req.userId]);
    return res.json(resultado.rows);
    
};

export const getTarea = async(req, res) =>{
    const resultado = await pool.query("SELECT * FROM tareas WHERE id = $1", [req.params.id]);
    if (resultado.rows.length === 0){
        return res.status(404).json({ message: "No se encontro la tarea"});
    }
    return res.json(resultado.rows[0]);
};

export const createTarea = async (req, res, next) => {
    const { titulo, descripcion} = req.body;
    try {
        const resultado = await pg.query("INSERT INTO tareas (titulo, descripcion, usuario_id) VALUES ($1, $2, $3) RETURNING *", [titulo, descripcion, req.userId]);
        console.log(resultado.rows[0]);
        res.json(resultado.rows[0]);
    } catch (error) {
        if (error.code === "23505") {

        return res.status(409).json({ message: "La tarea ya existe" });
        next(error);
    }}
    
};

export const updateTarea = async(req, res) => {
    const id = req.params.id;
    const { titulo, descripcion } = req.body;
    const resultado = await pool.query("UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3 RETURNING *", [titulo, descripcion, id]);
    if (resultado.rowCount === 0) {
        return res.status(404).json({ message: "No se encontro la tarea" });
    }
    return res.json(resultado.rows[0]);

};

export const deleteTarea = async (req, res) => {
    const resultado = await pool.query("DELETE FROM tareas WHERE id = $1", [req.params.id]);
    console.log(resultado);
    if (resultado.rowCount === 0) {
        return res.status(404).json({ message: "No se encontro la tarea" });
    }
    return res.sendStatus(204);

};


