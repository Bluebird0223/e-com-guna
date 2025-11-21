import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Cart: React.FC = () => {
    const { cart, removeFromCart, total } = useCart();

    if (cart.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Your bag is empty</h2>
                <p className="mt-4 text-gray-500">Start shopping to add items to your bag.</p>
                <Link to="/" className="mt-8 inline-block bg-indigo-600 px-8 py-3 text-white rounded-md hover:bg-indigo-700">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
            <div className="mt-8">
                <div className="flow-root">
                    <ul className="-my-6 divide-y divide-gray-200">
                        {cart.map((item) => (
                            <li key={`${item.id}-${item.selectedSize}`} className="py-6 flex">
                                <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                                    <img
                                        src={item.imageUrl.startsWith('http') ? item.imageUrl : `http://localhost:3000${item.imageUrl}`}
                                        alt={item.name}
                                        className="w-full h-full object-center object-cover"
                                    />
                                </div>

                                <div className="ml-4 flex-1 flex flex-col">
                                    <div>
                                        <div className="flex justify-between text-base font-medium text-gray-900">
                                            <h3>{item.name}</h3>
                                            <p>${item.price * item.quantity}</p>
                                        </div>
                                        <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                                        <p className="mt-1 text-sm text-gray-500">Size: {item.selectedSize}</p>
                                    </div>
                                    <div className="flex-1 flex items-end justify-between text-sm">
                                        <p className="text-gray-500">Qty {item.quantity}</p>

                                        <div className="flex">
                                            <button
                                                type="button"
                                                onClick={() => removeFromCart(item.id, item.selectedSize)}
                                                className="font-medium text-indigo-600 hover:text-indigo-500"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="border-t border-gray-200 py-6 px-4 sm:px-6 mt-8">
                <div className="flex justify-between text-base font-medium text-gray-900">
                    <p>Subtotal</p>
                    <p>${total}</p>
                </div>
                <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                <div className="mt-6">
                    <Link
                        to="/checkout"
                        className="flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                    >
                        Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};
