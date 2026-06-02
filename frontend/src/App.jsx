import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false); // Controls the sliding side panel drawer

  // ⚡ DYNAMIC: Adds a product or increments its quantity if it already exists
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true); // Automatically slides the cart open dynamically for a premium feel!
  };

  // ⚡ DYNAMIC: Updates quantity directly from the input selectors inside the drawer
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // ⚡ DYNAMIC: Removes an item completely from the state array
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // 🧮 LIVE CALCULATION: Instantly computes running costs and total items
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const isAuthenticated = localStorage.getItem("token");

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-600 selection:text-white antialiased relative overflow-x-hidden">
        
        {isAuthenticated && (
          <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-slate-200/50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex h-20 items-center justify-between">
                
                {/* Brand Logo Group */}
                <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-6 group-hover:scale-105 transition-all duration-300">
                    <span className="text-white font-black text-xl">M</span>
                  </div>
                  <span className="text-xl font-black tracking-tight text-slate-900">
                    Modular<span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Store</span>
                  </span>
                </div>

                {/* Navigation Menu */}
                <nav className="flex items-center gap-8">
                  <span className="text-sm font-semibold text-indigo-600 cursor-pointer">Storefront</span>
                  
                  {/* DYNAMIC TRIGGER: Clicking this updates the state and slides open the cart */}
                  <button 
                    onClick={() => setIsCartOpen(true)}
                    className="flex items-center gap-2.5 bg-slate-900 text-white pl-4 pr-3 py-2 rounded-full text-xs font-bold shadow-md shadow-slate-900/10 hover:bg-slate-800 transition-all cursor-pointer group active:scale-95"
                  >
                    <span>View Basket</span>
                    <span className="bg-indigo-500 text-white h-5 px-2 rounded-full flex items-center justify-center font-black transition-transform duration-300 group-hover:scale-110">
                      {totalItems}
                    </span>
                  </button>

                  <button onClick={handleLogout} className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-rose-600 transition-colors">
                    Logout
                  </button>
                </nav>
              </div>
            </div>
          </header>
        )}

        {/* 🛒 SLIDING REAL-TIME CART DRAWER PANEL */}
        <div className={`fixed inset-y-0 right-0 w-full sm:w-[450px] bg-white shadow-2xl z-50 border-l border-slate-200 flex flex-col transition-transform duration-500 ease-out ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}>
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Your Configuration</h2>
              <p className="text-xs text-slate-500 mt-0.5">Review and adjust your selected gear hardware options.</p>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:shadow-sm transition-all"
            >
              ✕
            </button>
          </div>

          {/* Real-time Dynamic Items Feed */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <span className="text-4xl mb-2">🛒</span>
                <p className="text-slate-400 text-sm font-medium">Your configuration is completely empty.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4 bg-slate-50/50 p-3 rounded-2xl border border-slate-100 transition-all hover:bg-slate-50">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl border border-slate-200/60 bg-white" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 truncate">{item.name}</h4>
                    <p className="text-sm font-black text-indigo-600 mt-0.5">${(item.price * item.quantity).toFixed(2)}</p>
                    
                    {/* Real-time Counter Mechanism */}
                    <div className="flex items-center gap-2 mt-2">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-6 w-6 rounded bg-white border border-slate-200 flex items-center justify-center text-xs font-bold hover:bg-slate-100 active:scale-90 transition-all"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-slate-700 w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-6 w-6 rounded bg-white border border-slate-200 flex items-center justify-center text-xs font-bold hover:bg-slate-100 active:scale-90 transition-all"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-300 hover:text-rose-500 text-xs font-medium p-2 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Drawer Real-time Totals Footer */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-slate-50/80 backdrop-blur-sm space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-500">Subtotal Cost</span>
                <span className="text-2xl font-black text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => alert("Checkout pipeline integration arriving soon!")}
                className="w-full bg-indigo-600 text-white font-semibold py-3.5 rounded-xl text-center hover:bg-indigo-700 active:scale-[0.99] shadow-lg shadow-indigo-600/10 transition-all text-sm"
              >
                Proceed to Secure Checkout
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Background Backdrop overlay when drawer is open */}
        {isCartOpen && (
          <div 
            onClick={() => setIsCartOpen(false)} 
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-xs z-40 transition-opacity duration-300"
          />
        )}

        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedRoute><CatalogPage addToCart={addToCart} /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;