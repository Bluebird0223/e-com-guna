import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface BentoGridProps {
    products: Product[];
}

export const BentoGrid: React.FC<BentoGridProps> = ({ products }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
            {products.map((product, i) => (
                <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className={`group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 ${i % 7 === 0 ? 'md:col-span-2 md:row-span-2' :
                        i % 3 === 0 ? 'md:row-span-2' : ''
                        } bg-white`}
                >
                    <img
                        src={product.imageUrl.startsWith('http') ? product.imageUrl : `http://localhost:3000${product.imageUrl}`}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h3 className="text-white text-xl font-bold">{product.name}</h3>
                        <p className="text-gray-200 text-sm mt-1">${product.price}</p>
                    </div>
                </Link>
            ))}
        </div>
    );
};
