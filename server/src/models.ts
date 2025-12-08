import mongoose, { Schema, Document } from 'mongoose';
import { Product, Order, User } from './types';

// User Schema
const UserSchema = new Schema<User & Document>({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    createdAt: { type: Date, default: Date.now },
});

export const UserModel = mongoose.model<User & Document>('User', UserSchema);

// Product Schema
const ProductSchema = new Schema<Product & Document>({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    sizes: { type: [String], required: true },
    imageUrl: { type: String, required: true },
    stock: { type: Number, required: true },
});

// Create text index for search functionality
ProductSchema.index({ name: 'text', description: 'text', category: 'text' });

export const ProductModel = mongoose.model<Product & Document>('Product', ProductSchema);

// Order Schema
const OrderSchema = new Schema<Order & Document>({
    id: { type: String, required: true, unique: true },
    products: [{
        productId: { type: String, required: true },
        quantity: { type: Number, required: true },
        size: { type: String, required: true }
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    paymentId: { type: String },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    userId: { type: String },
    createdAt: { type: Date, default: Date.now },
});

export const OrderModel = mongoose.model<Order & Document>('Order', OrderSchema);
