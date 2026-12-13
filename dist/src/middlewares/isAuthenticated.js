import jwt from 'jsonwebtoken';
export default function isAuthenticated(req, res, next) {
    // Receber o token
    const authToken = req.headers.authorization;
    // ! Verificar se existe token
    if (!authToken) {
        return res.status(401).end();
    }
    const [, token] = authToken.split(' ');
    // Verificar e validar o token
    try {
        const { sub } = jwt.verify(token, process.env.JWT_SECRET);
        // * Recuperar o id do token e colocar dentro da variavel user_id dentro Request
        req.user_id = sub;
        return next();
    }
    catch (err) {
        return res.status(401).end();
    }
}
//# sourceMappingURL=isAuthenticated.js.map