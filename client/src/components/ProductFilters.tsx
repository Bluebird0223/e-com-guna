import React from 'react';
import { Filter, X } from 'lucide-react';

interface ProductFiltersProps {
    categories: string[];
    selectedCategories: string[];
    onCategoryChange: (category: string) => void;
    priceRange: [number, number];
    onPriceChange: (range: [number, number]) => void;
    sizes: string[];
    selectedSizes: string[];
    onSizeChange: (size: string) => void;
    onClearFilters: () => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
    categories,
    selectedCategories,
    onCategoryChange,
    priceRange,
    onPriceChange,
    sizes,
    selectedSizes,
    onSizeChange,
    onClearFilters,
}) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Filter size={20} className="text-gray-700" />
                    <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                </div>
                <button
                    onClick={onClearFilters}
                    className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                    <X size={16} />
                    Clear
                </button>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
                <div className="space-y-2">
                    {categories.map((category) => (
                        <label key={category} className="flex items-center cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={selectedCategories.includes(category)}
                                onChange={() => onCategoryChange(category)}
                                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                            />
                            <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900">
                                {category}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Range Filter */}
            <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-3">
                    <input
                        type="range"
                        min="0"
                        max="10000"
                        value={priceRange[1]}
                        onChange={(e) => onPriceChange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>₹{priceRange[0]}</span>
                        <span>₹{priceRange[1]}</span>
                    </div>
                </div>
            </div>

            {/* Size Filter */}
            <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => onSizeChange(size)}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${selectedSizes.includes(size)
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
