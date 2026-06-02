import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartPage({ auth, setView }) {
  const { cart, cartTotal, clearCart } = useCart();

  const handleCheckout = async () => {
    if (!auth) {
      setView('login');
      return;
    }

    const res = await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${auth.token}`
      },
      body: JSON.stringify({ items: cart, total: cartTotal })
    });

    if (res.ok) {
      alert('Order processed successfully!');
      clearCart();
      setView('catalog');
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 border rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.product._id} className="flex justify-between border-b pb-3">
              <div>
                <p className="font-medium text-gray-800">{item.product.name}</p>
                <p className="text-xs text-gray-500">${item.product.price} x {item.quantity}</p>
              </div>
              <span className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold text-lg pt-2">
            <span>Total:</span>
            <span className="text-indigo-600">${cartTotal.toFixed(2)}</span>
          </div>
          <button onClick={handleCheckout} className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium mt-4 hover:bg-indigo-700">
            {auth ? 'Place Order' : 'Log In to Checkout'}
          </button>
        </div>
      )}
    </div>
  );
}