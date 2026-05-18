import bcrypt from 'bcryptjs';
import { getPool } from '../utils/db.config';
import { UserDTO, LoginDTO, User } from '../types/user.types';
import userRepository from '../repositories/user.repository';

class UserService {
    async registrarse(userData: UserDTO): Promise<{ token: string; user: Partial<User> }> {
        try {
            const existingUser = await userRepository.findByEmail(userData.email);
            if (existingUser) {
                throw new Error('El correo ya está registrado');
            }

            const hashedPassword = await bcrypt.hash(userData.password, 10);
            const newUser = await userRepository.create({
                ...userData,
                password: hashedPassword
            });

            const token = btoa(String(newUser.id));
            return {
                token,
                user: {
                    id: newUser.id,
                    name: newUser.name,
                    email: newUser.email
                }
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async iniciarSesion(credentials: LoginDTO): Promise<{ token: string; user: Partial<User> }> {
        try {
            const user = await userRepository.findByEmail(credentials.email);
            if (!user) {
                throw new Error('Usuario no encontrado');
            }

            const passwordMatch = await bcrypt.compare(credentials.password, user.password);
            if (!passwordMatch) {
                throw new Error('Correo o contraseña incorrectos');
            }

            const token = btoa(String(user.id));
            return {
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async leer() {
        try {
            const pool = getPool();
            const result = await pool.request()
                .query('SELECT id, name, email, createdAt FROM Users');
            return result.recordset;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async getUserById(id: number): Promise<Partial<User>> {
        try {
            const user = await userRepository.findById(id);
            if (!user) {
                throw new Error('Usuario no encontrado');
            }
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}

export default new UserService();
