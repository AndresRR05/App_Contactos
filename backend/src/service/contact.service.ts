import sql from '../utils/db.config';
import { ContactDTO, Contact, ContactUpdateDTO } from '../types/contact.types';
import contactRepository from '../repositories/contact.repository';

class ContactService {
    async crear(contactData: ContactDTO): Promise<Contact> {
        try {
            if (!contactData.name || !contactData.phone) {
                throw new Error('El nombre y teléfono son requeridos');
            }
            return await contactRepository.create(contactData);
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async leer(userId: number): Promise<Contact[]> {
        try {
            return await contactRepository.findByUserId(userId);
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async obtenerPorId(id: number): Promise<Contact> {
        try {
            const contact = await contactRepository.findById(id);
            if (!contact) {
                throw new Error('Contacto no encontrado');
            }
            return contact;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async actualizar(id: number, contactData: Partial<ContactUpdateDTO>): Promise<Contact> {
        try {
            const updatedContact = await contactRepository.update(id, contactData);
            if (!updatedContact) {
                throw new Error('Contacto no encontrado');
            }
            return updatedContact;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async eliminar(id: number): Promise<boolean> {
        try {
            return await contactRepository.delete(id);
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}

export default new ContactService();
