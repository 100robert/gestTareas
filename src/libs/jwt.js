import jwt from "jsonwebtoken";

export const crearAccesoToken = (payload) => {
    return new Promise((resolve, reject) => {
        jwt.sign(
            payload,
            'mi_secreto',
            { expiresIn: '1d' },
            (err, token) => {
                if (err) reject(err);
                resolve(token);
            }
        );
    });
};
