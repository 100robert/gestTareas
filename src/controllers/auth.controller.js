import pool from "../db.js";
import bcrypt from "bcrypt";
import {crearAccesoToken} from "../libs/jwt.js";
import md5 from "md5";



export const login = async (req, res) => {
    const { email, password } = req.body;
    const resultado= await pool.query(
        "SELECT * FROM usuarios WHERE email = $1",
        [email]
    );
    if (resultado.rowsCount === 0) {
        return res.status(400).json({ error: 'Usuario no encontrado' });
    }
    const validPassword = await bcrypt.compare(password, resultado.rows[0].password);

    if (!validPassword) {
        return res.status(400).json({ error: 'Contraseña incorrecta' });
    }
    const token = await crearAccesoToken({
        id: resultado.rows[0].id,
    });
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'none',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
        //secure: process.env.NODE_ENV === 'production'
    });
    return res.json(resultado.rows[0]);
};

export const register = async (req, res) => {
    const { nombre, email, password } = req.body;

    try {
        

        const hashedPassword = await bcrypt.hash(password, 10);
        const gravatar = `https://gravatar.com/avatar/${md5(email)}?d=identicon`;
        const resultado = await pool.query(
            "INSERT INTO usuarios (nombre, email, password, gravatar) VALUES ($1, $2, $3, $4) RETURNING *",
            [nombre, email, hashedPassword, gravatar]
        );

        const token = await crearAccesoToken({
            id: resultado.rows[0].id,
        });

        res.cookie('token', token, {
            httpOnly: true,
            sameSite: 'none',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
            //secure: process.env.NODE_ENV === 'production'
        });

        return res.json(resultado.rows[0]);

    } catch (error) {
        if (error.code === '23505') {
            return res.status(400).json({
                error: 'El email ya está registrado'
            });
        }
        return res.status(500).json({ error: error.message });
    }
};

export const logout = (req, res) => {
    res.clearCookie('token');
    return res.sendStatus(200);
};

export const perfil = async(req, res) => {
    const resultado = await pool.query("SELECT * FROM usuarios WHERE id = $1", [req.userId]);
    return res.json(resultado.rows[0]);
};

