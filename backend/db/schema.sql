-- Crear la base de datos
CREATE DATABASE app_contactos_db;
GO

-- Usar la base de datos
USE app_contactos_db;
GO

-- Crear tabla de Usuarios
CREATE TABLE Users (
    id INT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(100) NOT NULL,
    email NVARCHAR(100) UNIQUE NOT NULL,
    password NVARCHAR(255) NOT NULL,
    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE()
);

-- Crear tabla de Contactos
CREATE TABLE Contacts (
    id INT PRIMARY KEY IDENTITY(1,1),
    userId INT NOT NULL,
    name NVARCHAR(100) NOT NULL,
    email NVARCHAR(100),
    phone NVARCHAR(20) NOT NULL,
    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE
);

-- Crear índices para búsquedas rápidas
CREATE INDEX idx_user_email ON Users(email);
CREATE INDEX idx_contact_userId ON Contacts(userId);

GO