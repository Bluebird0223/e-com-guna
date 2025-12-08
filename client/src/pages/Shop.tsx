import React, { useEffect, useState } from 'react';
import type { Product } from '../types';
import { BentoGrid } from '../components/BentoGrid';
import { SearchBar } from '../components/SearchBar';
import { Package } from 'lucide-react';

export const Shop: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch all products on mount
    useEffect(() => {
        fetch('http://localhost:3000/api/products')
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setFilteredProducts(data);
            })
            .catch((err) => console.error('Error fetching products:', err));
    }, []);

    // Handle search
    const handleSearch = async (query: string) => {
        setSearchQuery(query);

        // If query is empty, show all products
        if (!query.trim()) {
            setFilteredProducts(products);
            return;
        }

        setIsSearching(true);
        try {
            const response = await fetch(
                `http://localhost:3000/api/products/search?q=${encodeURIComponent(query)}`
            );
            const data = await response.json();
            setFilteredProducts(data);
        } catch (error) {
            console.error('Error searching products:', error);
            setFilteredProducts([]);
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
            {/* Logo */}
            <div className="flex items-center justify-center mb-8 text-center">
                <h1
                    className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 bg-clip-text text-transparent animate-gradient-x pb-2 cursor-pointer transition-all duration-500 ease-in-out transform hover:scale-102 font-outfit"
                >
                    Guna
                </h1>
            </div>

            {/* Search Bar */}
            <SearchBar onSearch={handleSearch} isLoading={isSearching} />

            {/* Results count */}
            {searchQuery && (
                <div className="mb-6 text-center">
                    <p className="text-gray-600 text-sm">
                        Found <span className="font-semibold text-purple-600">{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'result' : 'results'}
                        {searchQuery && <span> for "<span className="font-semibold">{searchQuery}</span>"</span>}
                    </p>
                </div>
            )}

            {/* Products Grid or Empty State */}
            {filteredProducts.length > 0 ? (
                <BentoGrid products={filteredProducts} />
            ) : (
                <div className="flex flex-col items-center justify-center py-16 px-4">
                    <div className="rounded-full bg-gray-100 p-6 mb-4">
                        <Package className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
                    <p className="text-gray-500 text-center max-w-md">
                        {searchQuery
                            ? `We couldn't find any products matching "${searchQuery}". Try searching for something else.`
                            : "No products available at the moment."}
                    </p>
                    {searchQuery && (
                        <button
                            onClick={() => handleSearch('')}
                            className="mt-6 px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-200"
                        >
                            View All Products
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};
