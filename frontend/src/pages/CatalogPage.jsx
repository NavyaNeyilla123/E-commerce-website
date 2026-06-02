import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

export default function CatalogPage({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Premium Editorial Header Block */}
      <div className="md:flex md:items-end md:justify-between mb-16 border-b border-slate-200/60 pb-10">
        <div className="max-w-xl">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 block mb-3 animate-fade-in">Curated Collection</span>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl leading-tight">
            Upgrade Your Workflow
          </h1>
          <p className="mt-4 text-base text-slate-500 leading-relaxed">
            Premium desktop hardware components curated and configured seamlessly through active SQLite database structures.
          </p>
        </div>
      </div>

      {/* Grid Layout Node with custom item gaps */}
      {products.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-slate-200/60 shadow-sm">
          <p className="text-slate-400 text-base font-medium">No active products found inside system architecture collections.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      )}
    </main>
  );
}