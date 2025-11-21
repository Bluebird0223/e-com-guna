export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    sizes: string[];
    imageUrl: string;
    stock: number;
}

export interface Order {
    id: string;
    products: { productId: string; quantity: number; size: string }[];
    totalAmount: number;
    status: 'pending' | 'paid' | 'failed';
    paymentId?: string;
    customerName: string;
    customerEmail: string;
    userId?: string; // Link order to user
    createdAt: Date;
}

export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    role: 'admin' | 'user';
    createdAt: Date;
}

export type CreateProductInput = Omit<Product, 'id'>;
export type UpdateProductInput = Partial<Omit<Product, 'id'>>;
