import React, { useState, useEffect, useCallback } from 'react';
import { Search, X, Loader2 } from 'lucide-react';

interface SearchBarProps {
    onSearch: (query: string) => void;
    isLoading?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading = false }) => {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    // Debounce search to avoid excessive API calls
    const debounceSearch = useCallback(
        (() => {
            let timeoutId: NodeJS.Timeout;
            return (searchQuery: string) => {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    onSearch(searchQuery);
                }, 300); // 300ms delay
            };
        })(),
        [onSearch]
    );

    useEffect(() => {
        debounceSearch(query);
    }, [query, debounceSearch]);

    const handleClear = () => {
        setQuery('');
        onSearch('');
    };

    return (
        <div className="w-full max-w-2xl mx-auto mb-8">
            <div
                className={`relative group transition-all duration-300 ${isFocused ? 'scale-105' : 'scale-100'
                    }`}
            >
                {/* Glassmorphism container */}
                <div
                    className={`relative flex items-center bg-white/80 backdrop-blur-md rounded-2xl border-2 transition-all duration-300 shadow-lg ${isFocused
                            ? 'border-purple-400 shadow-purple-200/50 shadow-xl'
                            : 'border-gray-200 hover:border-purple-300'
                        }`}
                >
                    {/* Search Icon */}
                    <div className="pl-5 pr-3">
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 text-purple-500 animate-spin" />
                        ) : (
                            <Search
                                className={`w-5 h-5 transition-colors duration-200 ${isFocused ? 'text-purple-500' : 'text-gray-400'
                                    }`}
                            />
                        )}
                    </div>

                    {/* Input Field */}
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder="Search for products, categories..."
                        className="flex-1 py-4 px-2 bg-transparent outline-none text-gray-800 placeholder-gray-400 font-medium text-base"
                    />

                    {/* Clear Button */}
                    {query && (
                        <button
                            onClick={handleClear}
                            className="pr-5 pl-3 group/clear transition-all duration-200"
                            aria-label="Clear search"
                        >
                            <div className="p-1.5 rounded-full bg-gray-200 group-hover/clear:bg-purple-500 transition-colors duration-200">
                                <X className="w-4 h-4 text-gray-600 group-hover/clear:text-white transition-colors duration-200" />
                            </div>
                        </button>
                    )}
                </div>

                {/* Gradient border effect on hover */}
                <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10 blur-xl ${isFocused ? 'opacity-30' : ''
                        }`}
                />
            </div>

            {/* Search hints */}
            {isFocused && !query && (
                <div className="mt-3 px-4 text-sm text-gray-500 animate-fade-in">
                    <p className="flex items-center gap-2">
                        <span className="text-purple-500">💡</span>
                        Try searching for "shirt", "dress", or browse by category
                    </p>
                </div>
            )}
        </div>
    );
};
