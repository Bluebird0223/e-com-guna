import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductGridProps {
    products: Product[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
    if (products.length === 0) {
        return (
            <div className="col-span-full flex flex-col items-center justify-center py-16">
                <p className="text-gray-500 text-lg mb-2">No products found</p>
                <p className="text-gray-400 text-sm">Try adjusting your filters</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
                <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                    <div className="aspect-square overflow-hidden bg-gray-100">
                        <img
                            src={product.imageUrl.startsWith('http') ? product.imageUrl : `http://localhost:3000${product.imageUrl}`}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                    </div>
                    <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">
                            {product.name}
                        </h3>
                        <p className="text-sm text-gray-500 mb-2 line-clamp-2">
                            {product.description}
                        </p>
                        <div className="flex items-center justify-between">
                            <span className="text-lg font-bold text-indigo-600">
                                ₹{product.price.toLocaleString()}
                            </span>
                            {product.stock > 0 ? (
                                <span className="text-xs text-green-600 font-medium">In Stock</span>
                            ) : (
                                <span className="text-xs text-red-600 font-medium">Out of Stock</span>
                            )}
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
};
