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

export interface CartItem extends Product {
    quantity: number;
    selectedSize: string;
}

export interface Order {
    id: string;
    products: { productId: string; quantity: number; size: string }[];
    totalAmount: number;
    status: 'pending' | 'paid' | 'failed';
    paymentId?: string;
    customerName: string;
    customerEmail: string;
    createdAt: string;
}
