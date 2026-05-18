import sql from 'mssql';
import { getPool } from '../utils/db.config';
import { User, UserDTO, LoginDTO } from '../types/user.types';

export class UserRepository {
    
    async create(user: UserDTO): Promise<User> {
        try {
            const pool = getPool();
            const result = await pool.request()
                .input('name', sql.NVarChar, user.name)
                .input('email', sql.NVarChar, user.email)
                .input('password', sql.NVarChar, user.password)
                .query('INSERT INTO Users (name, email, password) VALUES (@name, @email, @password); SELECT SCOPE_IDENTITY() as id;');
            
            return {
                id: result.recordset[0].id,
                name: user.name,
                email: user.email,
                password: user.password,
                createdAt: new Date(),
                updatedAt: new Date()
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async findByEmail(email: string): Promise<User | null> {
        try {
            const pool = getPool();
            const result = await pool.request()
                .input('email', sql.NVarChar, email)
                .query('SELECT * FROM Users WHERE email = @email');
            
            return result.recordset[0] || null;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async findById(id: number): Promise<User | null> {
        try {
            const pool = getPool();
            const result = await pool.request()
                .input('id', sql.Int, id)
                .query('SELECT * FROM Users WHERE id = @id');
            
            return result.recordset[0] || null;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async update(id: number, user: Partial<User>): Promise<User | null> {
        try {
            const pool = getPool();
            const updates: string[] = [];
            const request = pool.request();
            
            request.input('id', sql.Int, id);
            
            if (user.name) {
                updates.push('name = @name');
                request.input('name', sql.NVarChar, user.name);
            }
            if (user.email) {
                updates.push('email = @email');
                request.input('email', sql.NVarChar, user.email);
            }
            if (user.password) {
                updates.push('password = @password');
                request.input('password', sql.NVarChar, user.password);
            }
            
            updates.push('updatedAt = GETDATE()');
            
            const query = `UPDATE Users SET ${updates.join(', ')} WHERE id = @id; SELECT * FROM Users WHERE id = @id;`;
            const result = await request.query(query);
            
            return result.recordset[0] || null;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async delete(id: number): Promise<boolean> {
        try {
            const pool = getPool();
            const result = await pool.request()
                .input('id', sql.Int, id)
                .query('DELETE FROM Users WHERE id = @id');
            
            return result.rowsAffected[0] > 0;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}

export default new UserRepository();
