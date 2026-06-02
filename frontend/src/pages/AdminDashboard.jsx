import React, { useState } from 'react';

export default function AdminDashboard({ auth, setView }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${auth.token}`
      },
      body: JSON.stringify({ name, price: parseFloat(price), description })
    });

    if (res.ok) {
      alert('Product created successfully!');
      setView('catalog');
    } else {
      alert('Creation action blocked.');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white border p-6 rounded-xl shadow-sm">
      <h2 className="text-xl font-bold text-amber-600 mb-4">Admin Inventory System</h2>
      <form onSubmit={handleCreate} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1">Product Title</label>
          <input type="text" required onChange={e => setName(e.target.value)} className="w-full border rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1">Price ($)</label>
          <input type="number" step="0.01" required onChange={e => setPrice(e.target.value)} className="w-full border rounded p-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1">Description</label>
          <textarea onChange={e => setDescription(e.target.value)} className="w-full border rounded p-2 text-sm"></textarea>
        </div>
        <button type="submit" className="w-full bg-amber-600 text-white py-2 rounded font-medium hover:bg-amber-700">Publish Product</button>
      </form>
    </div>
  );
}