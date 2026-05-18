import dotenv from 'dotenv';
import sql from 'mssql';

dotenv.config();

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'app_contactos_db',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

let pool: sql.ConnectionPool;

export async function connectDB() {
    try {
        pool = new sql.ConnectionPool(config);
        await pool.connect();
        console.log('Conectado a SQL Server - app_contactos_db');
        return pool;
    } catch (error) {
        console.error('Error en conexión SQL Server', error);
        throw error;
    }
}

export function getPool(): sql.ConnectionPool {
    if (!pool) {
        throw new Error('Base de datos no conectada');
    }
    return pool;
}

export default sql;
