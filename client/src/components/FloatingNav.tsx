import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const FloatingNav: React.FC = () => {
    const location = useLocation();
    const { cart } = useCart();
    const { user } = useAuth();
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
            <nav className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 animate-gradient-x backdrop-blur-lg border border-white/20 shadow-lg rounded-full px-6 py-3 flex items-center space-x-8 transition-all duration-300 hover:shadow-xl hover:scale-105">
                <Link
                    to="/"
                    className={`p-2 rounded-full transition-colors duration-200 ${isActive('/') ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                >
                    <Home size={24} />
                </Link>

                <Link
                    to="/products"
                    className={`p-2 rounded-full transition-colors duration-200 ${isActive('/products') ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                >
                    <ShoppingBag size={24} />
                </Link>

                <Link
                    to="/cart"
                    className={`relative p-2 rounded-full transition-colors duration-200 ${isActive('/cart') ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                >
                    <ShoppingCart size={24} />
                    {itemCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                            {itemCount}
                        </span>
                    )}
                </Link>

                <Link
                    to={user ? "/profile" : "/login"}
                    className={`p-2 rounded-full transition-colors duration-200 ${isActive('/profile') || isActive('/login') ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                >
                    <User size={24} />
                </Link>
            </nav>
        </div>
    );
};
