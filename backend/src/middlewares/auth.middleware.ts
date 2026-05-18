import { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request {
    userId?: number;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Token no proporcionado' });
        }

        const token = authHeader.slice(7);
        
        const userId = Number(atob(token));
        
        if (isNaN(userId)) {
            return res.status(401).json({ message: 'Token inválido' });
        }

        req.userId = userId;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token inválido' });
    }
};
