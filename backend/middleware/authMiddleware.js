import jwt from "jsonwebtoken";

export const authMiddleWare = (req, res, next) => {
    const secret_key = process.env.SECRET_KEY;
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: "Token no proporcionado" });
    }

    const token = authHeader && authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, secret_key);
        req.user = decoded;
        next();
    } catch (error) {
        console.error("Error al verificar token:", error.message);
        return res.status(401).json({ message: "Token inválido" });
    }
};