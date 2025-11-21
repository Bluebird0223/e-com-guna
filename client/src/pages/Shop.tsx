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
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Collection</h1>
                <span className="text-gray-500">{products.length} Items</span>
            </div>
            <BentoGrid products={products} />
        </div>
    );
};
