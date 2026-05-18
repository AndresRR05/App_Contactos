import { Request, Response } from 'express';
import contactService from '../service/contact.service';

export class ContactController {
    async crear(req: Request, res: Response) {
        const { name, phone, email, userId } = req.body;
        if (!name || !phone || !userId) return res.status(400).json({ message: 'Faltan datos' });
        try {
            const contact = await contactService.crear({ name, phone, email, userId });
            return res.status(201).json(contact);
        } catch (error: any) {
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }

    async leer(req: Request, res: Response) {
        const userId = Number(req.params.userId);
        if (!userId) return res.status(400).json({ message: 'ID de usuario inválido' });
        try {
            const contacts = await contactService.leer(userId);
            return res.json(contacts);
        } catch (error: any) {
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }

    async obtenerPorId(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: 'ID inválido' });
        try {
            const contact = await contactService.obtenerPorId(id);
            return res.json(contact);
        } catch (error: any) {
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }

    async actualizar(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: 'ID inválido' });
        try {
            const contact = await contactService.actualizar(id, req.body);
            return res.json(contact);
        } catch (error: any) {
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }

    async eliminar(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!id) return res.status(400).json({ message: 'ID inválido' });
        try {
            await contactService.eliminar(id);
            return res.json({ message: 'Contacto eliminado correctamente' });
        } catch (error: any) {
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
    }
}

export default new ContactController();
