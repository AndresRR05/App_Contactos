import express from 'express';
import { UserController } from '../controller/user.controller';

const router = express.Router();
const controller = new UserController();

router.post('/registrarse', controller.register.bind(controller));
router.post('/ingresar', controller.login.bind(controller));
router.get('/', controller.leer.bind(controller));
router.get('/:id', controller.obtenerPorId.bind(controller));
router.patch('/', controller.update.bind(controller));
router.delete('/', controller.delete.bind(controller));

export default router;
