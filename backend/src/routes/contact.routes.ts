import express from 'express';
import { ContactController } from '../controller/contact.controller';

const router = express.Router();
const controller = new ContactController();

router.post('/', controller.crear.bind(controller));
router.get('/user/:userId', controller.leer.bind(controller));
router.get('/:id', controller.obtenerPorId.bind(controller));
router.patch('/:id', controller.actualizar.bind(controller));
router.delete('/:id', controller.eliminar.bind(controller));

export default router;
