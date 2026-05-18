export interface ContactDTO {
    userId: number;
    name: string;
    email?: string;
    phone: string;
}

export interface ContactUpdateDTO {
    id: number;
    name?: string;
    email?: string;
    phone?: string;
}

export interface Contact {
    id: number;
    userId: number;
    name: string;
    email?: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
}
