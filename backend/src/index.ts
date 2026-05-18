import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './utils/db.config';
import { authMiddleware } from './middlewares/auth.middleware';
import userRouter from './routes/user.routes';
import contactRouter from './routes/contact.routes';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use('/users', userRouter);
app.use('/contacts', authMiddleware, contactRouter);

function initServer(){
    const port = process.env.PORT || 3001;
    app.listen(port, () => console.log(`Servidor app-contactos corriendo en http://localhost:${port}`));
}

connectDB().then(initServer).catch(err => {
    console.error('Error conectando a la base de datos', err);
});
