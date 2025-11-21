import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

declare global {
    interface Window {
        Razorpay: any;
    }
}

export const Checkout: React.FC = () => {
    const { cart, total, clearCart } = useCart();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleCheckout = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await loadRazorpay();
        if (!res) {
            alert('Razorpay SDK failed to load. Are you online?');
            return;
        }

        const products = cart.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            size: item.selectedSize
        }));

        try {
            const result = await fetch('http://localhost:3000/api/orders/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ products, customerName: name, customerEmail: email }),
            });

            if (!result.ok) {
                const errorData = await result.json();
                alert(`Payment Error: ${errorData.error || 'Server error. Are you online?'}`);
                return;
            }

            const { order, key } = await result.json();

            const options = {
                key: key,
                amount: order.totalAmount * 100,
                currency: 'INR',
                name: 'StyleStore',
                description: 'Test Transaction',
                order_id: order.id,
                handler: async function (response: any) {
                    const data = {
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_signature: response.razorpay_signature,
                    };

                    const verifyRes = await fetch('http://localhost:3000/api/orders/verify', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data),
                    });

                    const verifyData = await verifyRes.json();

                    if (verifyData.status === 'success') {
                        alert('Payment Successful');
                        clearCart();
                    } else {
                        alert('Payment Failed');
                    }
                },
                prefill: {
                    name: name,
                    email: email,
                },
                theme: {
                    color: '#61dafb',
                },
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        } catch (error) {
            console.error('Checkout error:', error);
            alert('An unexpected error occurred.');
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
            <form onSubmit={handleCheckout} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                </div>
                <div className="border-t border-gray-200 pt-6">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                        <p>Total</p>
                        <p>${total}</p>
                    </div>
                    <button
                        type="submit"
                        className="w-full mt-6 bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Pay Now
                    </button>
                </div>
            </form>
        </div>
    );
};
