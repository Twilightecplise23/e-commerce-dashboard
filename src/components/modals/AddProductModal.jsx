import React, { useState } from 'react';
import { X, Plus, Package } from 'lucide-react';

export default function AddProductModal({ onClose, onAddProduct }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Luxury Apparel',
    price: '',
    stock: '',
    sku: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.stock) return;

    const newProd = {
      id: `PROD-${Math.floor(100 + Math.random() * 900)}`,
      name: formData.name,
      sku: formData.sku || `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
      category: formData.category,
      price: parseFloat(formData.price),
      salesCount: 0,
      stock: parseInt(formData.stock, 10),
      image: formData.image,
      description: formData.description || 'No description provided.'
    };

    onAddProduct(newProd);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card" style={{ width: '100%', maxWidth: '540px', margin: 'auto', zIndex: 60 }} onClick={(e) => e.stopPropagation()}>
        <div className="card-header" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div>
            <h3 className="card-title"><Package size={18} /> Add New Catalog Product</h3>
            <p className="card-subtitle">Create a new item in your retail inventory</p>
          </div>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Product Title *</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Italian Leather Crossbody Bag"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              >
                <option value="Luxury Apparel">Luxury Apparel</option>
                <option value="Electronics">Electronics</option>
                <option value="Home & Living">Home & Living</option>
                <option value="Beauty & Care">Beauty & Care</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>SKU Code</label>
              <input 
                type="text" 
                placeholder="e.g. LXR-BAG-09"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Price ($) *</label>
              <input 
                type="number" 
                step="0.01"
                required
                placeholder="299.00"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Initial Stock Units *</label>
              <input 
                type="number" 
                required
                placeholder="50"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Product Description</label>
            <textarea 
              rows={3}
              placeholder="Enter product features and material specs..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem', fontFamily: 'inherit' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary"><Plus size={16} /> Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
}
