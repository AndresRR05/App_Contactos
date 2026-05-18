import { Request, Response } from 'express';
import userService from '../service/user.service';

export class UserController {
    async register(req: Request, res: Response) {
        const { name, email, password } = req.body;
        if (!name || !email || !password) return res.status(400).json({ message: 'Faltan datos' });
        try {
            const result = await userService.registrarse({ name, email, password });
            return res.json(result);
        } catch (error: any) {
            if (error.message.includes('registrado')) {
                return res.status(409).json({ message: error.message });
            }
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }

    async login(req: Request, res: Response) {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Faltan datos' });
        try {
            const result = await userService.iniciarSesion({ email, password });
            return res.json(result);
        } catch (error: any) {
            if (error.message.includes('no encontrado')) {
                return res.status(404).json({ message: error.message });
            }
            if (error.message.includes('incorrectos')) {
                return res.status(401).json({ message: error.message });
            }
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }

    async leer(req: Request, res: Response) {
        try {
            const users = await userService.leer();
            return res.json(users);
        } catch (error: any) {
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }

    async obtenerPorId(req: Request, res: Response) {
        const userId = Number(req.params.id);
        if (!userId) return res.status(400).json({ message: 'ID inválido' });
        try {
            const user = await userService.getUserById(userId);
            return res.json(user);
        } catch (error: any) {
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }

    async update(req: Request, res: Response) {
        // placeholder - No se implementa por seguridad en este proyecto
        return res.status(501).json({ message: 'No implementado' });
    }

    async delete(req: Request, res: Response) {
        // placeholder - No se implementa por seguridad en este proyecto
        return res.status(501).json({ message: 'No implementado' });
    }
}

export default new UserController();
