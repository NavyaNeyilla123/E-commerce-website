import React from 'react';
import { useCart } from '../context/CartContext';

export default function Navbar({ setView, auth, onLogout }) {
  const { cartCount } = useCart();

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600 cursor-pointer" onClick={() => setView('catalog')}>
          ModularStore
        </h1>
        <nav className="flex items-center space-x-6">
          <button onClick={() => setView('catalog')} className="text-gray-600 hover:text-indigo-600 font-medium">Catalog</button>
          <button onClick={() => setView('cart')} className="text-gray-600 hover:text-indigo-600 font-medium">
            Cart <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-0.5 rounded-full ml-1">{cartCount}</span>
          </button>
          {auth?.role === 'admin' && (
            <button onClick={() => setView('admin')} className="text-amber-600 hover:underline font-medium">Admin Panel</button>
          )}
          {auth ? (
            <button onClick={onLogout} className="text-red-500 hover:underline text-sm font-medium">Logout</button>
          ) : (
            <button onClick={() => setView('login')} className="bg-indigo-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-indigo-700">Login</button>
          )}
        </nav>
      </div>
    </header>
  );
}