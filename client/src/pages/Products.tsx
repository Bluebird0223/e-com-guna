import React, { useEffect, useState, useMemo } from 'react';
import type { Product } from '../types';
import { ProductFilters } from '../components/ProductFilters';
import { ProductGrid } from '../components/ProductGrid';
import { ChevronDown } from 'lucide-react';

export const Products: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high'>('name');

    useEffect(() => {
        fetch('http://localhost:3000/api/products')
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error('Error fetching products:', err));
    }, []);

    // Extract unique categories and sizes
    const categories = useMemo(() => {
        return Array.from(new Set(products.map(p => p.category)));
    }, [products]);

    const sizes = useMemo(() => {
        const allSizes = products.flatMap(p => p.sizes);
        return Array.from(new Set(allSizes)).sort();
    }, [products]);

    // Filter and sort products
    const filteredProducts = useMemo(() => {
        let filtered = products.filter(product => {
            // Category filter
            if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
                return false;
            }

            // Price filter
            if (product.price < priceRange[0] || product.price > priceRange[1]) {
                return false;
            }

            // Size filter
            if (selectedSizes.length > 0 && !product.sizes.some(size => selectedSizes.includes(size))) {
                return false;
            }

            return true;
        });

        // Sort products
        if (sortBy === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        }

        return filtered;
    }, [products, selectedCategories, priceRange, selectedSizes, sortBy]);

    const handleCategoryChange = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const handleSizeChange = (size: string) => {
        setSelectedSizes(prev =>
            prev.includes(size)
                ? prev.filter(s => s !== size)
                : [...prev, size]
        );
    };

    const handleClearFilters = () => {
        setSelectedCategories([]);
        setPriceRange([0, 10000]);
        setSelectedSizes([]);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
            {/* Header */}
            <div className="flex items-center justify-center mb-8 text-center">
                <h1 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 bg-clip-text text-transparent animate-gradient-x pb-2 cursor-pointer transition-all duration-500 ease-in-out transform hover:scale-102 font-outfit">
                    Guna
                </h1>
            </div>

            {/* Results and Sort */}
            <div className="flex items-center justify-between mb-6">
                <p className="text-gray-600">
                    Showing <span className="font-semibold">{filteredProducts.length}</span> of{' '}
                    <span className="font-semibold">{products.length}</span> products
                </p>
                <div className="relative">
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                    >
                        <option value="name">Sort by Name</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <div className="lg:col-span-1">
                    <ProductFilters
                        categories={categories}
                        selectedCategories={selectedCategories}
                        onCategoryChange={handleCategoryChange}
                        priceRange={priceRange}
                        onPriceChange={setPriceRange}
                        sizes={sizes}
                        selectedSizes={selectedSizes}
                        onSizeChange={handleSizeChange}
                        onClearFilters={handleClearFilters}
                    />
                </div>

                {/* Product Grid */}
                <div className="lg:col-span-3">
                    <ProductGrid products={filteredProducts} />
                </div>
            </div>
        </div>
    );
};
