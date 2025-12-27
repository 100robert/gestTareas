import jwt from "jsonwebtoken";

export const isAuth = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "No estás autorizado" });
    }
    jwt.verify(token, 'mi_secreto', (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: "No estás autorizado" });
        }
        req.userId = decoded.id;

        next();
    });
    
}