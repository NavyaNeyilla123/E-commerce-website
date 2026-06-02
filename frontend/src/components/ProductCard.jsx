import React from 'react';

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="group bg-white rounded-[24px] border border-slate-200/60 shadow-sm hover:shadow-[0_20px_50px_rgba(99,102,241,0.08)] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col overflow-hidden">
      
      {/* Studio View Frame Wrapper */}
      <div className="w-full h-64 bg-slate-50/50 overflow-hidden relative border-b border-slate-100/80 flex items-center justify-center p-5">
        
        {/* Floating Category Tag */}
        <span className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md text-[10px] font-bold tracking-widest text-slate-700 uppercase px-3 py-1.5 rounded-full border border-slate-200/30 shadow-sm">
          Hardware
        </span>

        {/* Studio Photo Layer with slow-ease zoom hook */}
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover rounded-2xl transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Information Core Structure */}
      <div className="p-6 flex flex-col flex-grow">
        
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight transition-colors duration-200 group-hover:text-indigo-600 line-clamp-1">
            {product.name}
          </h3>
          <span className="text-lg font-black text-slate-900 whitespace-nowrap">
            ${Number(product.price).toFixed(2)}
          </span>
        </div>

        {/* Truncated fluid text framework */}
        <p className="text-sm text-slate-500 leading-relaxed mb-6 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        {/* Modern Interactive Trigger Pill */}
        <button 
          onClick={() => addToCart && addToCart(product)}
          className="w-full bg-slate-50 hover:bg-indigo-600 text-slate-800 hover:text-white font-semibold text-sm py-3.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 border border-slate-200/80 hover:border-indigo-600 shadow-sm hover:shadow-lg hover:shadow-indigo-500/10 active:scale-[0.98]"
        >
          <span>Add to Configuration</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>

      </div>
    </div>
  );
}