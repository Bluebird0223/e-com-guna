import React from 'react';
import { Link } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Link
                    to="/admin/products"
                    className="block p-6 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
                >
                    <h2 className="text-xl font-semibold text-gray-900">Manage Products</h2>
                    <p className="mt-2 text-gray-600">Add, edit, or remove products from the store.</p>
                </Link>
                <div className="block p-6 bg-white rounded-lg shadow opacity-50 cursor-not-allowed">
                    <h2 className="text-xl font-semibold text-gray-900">Manage Orders</h2>
                    <p className="mt-2 text-gray-600">View and process customer orders (Coming Soon).</p>
                </div>
            </div>
        </div>
    );
};
