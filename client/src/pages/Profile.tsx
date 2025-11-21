import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import type { Order } from '../types';

export const Profile: React.FC = () => {
    const { user, logout } = useAuth();
    // const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        // Fetch user orders (mock implementation for now as we don't have a specific user-orders endpoint yet)
        // In a real app, we'd fetch /api/orders/my-orders
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Hello, {user?.name}</h1>
                    <p className="text-gray-500">{user?.email}</p>
                </div>
                <button
                    onClick={logout}
                    className="bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                >
                    Sign Out
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                    <h2 className="text-lg font-semibold text-gray-900">Your Orders</h2>
                </div>
                <div className="p-6 text-center text-gray-500">
                    <p>No orders found yet. Start shopping!</p>
                </div>
            </div>
        </div>
    );
};
