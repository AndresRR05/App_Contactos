import sql from 'mssql';
import { getPool } from '../utils/db.config';
import { Contact, ContactDTO, ContactUpdateDTO } from '../types/contact.types';

export class ContactRepository {
    
    async create(contact: ContactDTO): Promise<Contact> {
        try {
            const pool = getPool();
            const result = await pool.request()
                .input('userId', sql.Int, contact.userId)
                .input('name', sql.NVarChar, contact.name)
                .input('email', sql.NVarChar, contact.email || null)
                .input('phone', sql.NVarChar, contact.phone)
                .query('INSERT INTO Contacts (userId, name, email, phone) VALUES (@userId, @name, @email, @phone); SELECT SCOPE_IDENTITY() as id;');
            
            return {
                id: result.recordset[0].id,
                ...contact,
                createdAt: new Date(),
                updatedAt: new Date()
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async findById(id: number): Promise<Contact | null> {
        try {
            const pool = getPool();
            const result = await pool.request()
                .input('id', sql.Int, id)
                .query('SELECT * FROM Contacts WHERE id = @id');
            
            return result.recordset[0] || null;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async findByUserId(userId: number): Promise<Contact[]> {
        try {
            const pool = getPool();
            const result = await pool.request()
                .input('userId', sql.Int, userId)
                .query('SELECT * FROM Contacts WHERE userId = @userId ORDER BY createdAt DESC');
            
            return result.recordset || [];
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async update(id: number, contact: Partial<ContactUpdateDTO>): Promise<Contact | null> {
        try {
            const pool = getPool();
            const updates: string[] = [];
            const request = pool.request();
            
            request.input('id', sql.Int, id);
            
            if (contact.name) {
                updates.push('name = @name');
                request.input('name', sql.NVarChar, contact.name);
            }
            if (contact.email !== undefined) {
                updates.push('email = @email');
                request.input('email', sql.NVarChar, contact.email || null);
            }
            if (contact.phone) {
                updates.push('phone = @phone');
                request.input('phone', sql.NVarChar, contact.phone);
            }
            
            updates.push('updatedAt = GETDATE()');
            
            const query = `UPDATE Contacts SET ${updates.join(', ')} WHERE id = @id; SELECT * FROM Contacts WHERE id = @id;`;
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
                .query('DELETE FROM Contacts WHERE id = @id');
            
            return result.rowsAffected[0] > 0;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}

export default new ContactRepository();
