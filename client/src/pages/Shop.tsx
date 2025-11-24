import React, { useEffect, useState } from 'react';
import type { Product } from '../types';
import { BentoGrid } from '../components/BentoGrid';

export const Shop: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch('http://localhost:3000/api/products')
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error('Error fetching products:', err));
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
            <div className="flex items-center justify-center mb-8 text-center">
                <h1
                    className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 bg-clip-text text-transparent animate-gradient-x pb-2 cursor-pointer transition-all duration-500 ease-in-out transform hover:scale-102 font-outfit"
                >
                    Guna
                </h1>
            </div>
            <BentoGrid products={products} />
        </div>
    );
};
