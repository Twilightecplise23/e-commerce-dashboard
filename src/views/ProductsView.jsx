import React, { useState } from 'react';
import { Package, Search, Plus, Trash2, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function ProductsView({ products, onAddProductClick, onRestock, onDeleteProduct }) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');

  const categories = ['All', 'Luxury Apparel', 'Electronics', 'Home & Living', 'Beauty & Care'];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
    let matchesStock = true;
    if (stockFilter === 'In Stock') matchesStock = p.stock > 10;
    if (stockFilter === 'Low Stock') matchesStock = p.stock > 0 && p.stock <= 10;
    if (stockFilter === 'Out of Stock') matchesStock = p.stock === 0;
    return matchesSearch && matchesCat && matchesStock;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Products Header Bar */}
      <div className="card-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="serif-title" style={{ fontSize: '1.6rem' }}>Product Catalog ({products.length})</h2>
          <p className="card-subtitle">Manage inventory, prices, and stock allocation across channels</p>
        </div>
        <button className="btn btn-primary" onClick={onAddProductClick}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Filter Controls Bar */}
      <div className="card" style={{ padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', flex: 1 }}>
          <div className="search-box">
            <Search className="search-icon" size={16} />
            <input 
              type="text" 
              placeholder="Search products by title or SKU..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '260px' }}
            />
          </div>

          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ padding: '0.6rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', fontSize: '0.875rem' }}
          >
            {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
          </select>

          <select 
            value={stockFilter} 
            onChange={(e) => setStockFilter(e.target.value)}
            style={{ padding: '0.6rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', fontSize: '0.875rem' }}
          >
            <option value="All">All Stock Levels</option>
            <option value="In Stock">In Stock (&gt;10)</option>
            <option value="Low Stock">Low Stock (1-10)</option>
            <option value="Out of Stock">Out of Stock (0)</option>
          </select>
        </div>

        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Showing <strong>{filteredProducts.length}</strong> of {products.length} items
        </div>
      </div>

      {/* Products Grid Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Sales Count</th>
                <th>Stock Level</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <tr key={product.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img 
                          src={product.image} 
                          alt={product.name}
                          style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-heading)' }}>{product.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{product.description?.substring(0, 45)}...</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: '0.825rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{product.sku}</td>
                    <td><span className="badge" style={{ backgroundColor: 'var(--bg-surface-elevated)' }}>{product.category}</span></td>
                    <td style={{ fontWeight: 700, color: 'var(--text-heading)' }}>${product.price.toFixed(2)}</td>
                    <td>{product.salesCount} sold</td>
                    <td>
                      {product.stock > 10 ? (
                        <span className="badge badge-success"><CheckCircle2 size={13} /> {product.stock} in stock</span>
                      ) : product.stock > 0 ? (
                        <span className="badge badge-warning"><AlertTriangle size={13} /> {product.stock} low stock</span>
                      ) : (
                        <span className="badge badge-danger">Out of stock (0)</span>
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                        <button 
                          className="btn btn-secondary" 
                          style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                          onClick={() => onRestock(product.id)}
                          title="Add +50 inventory units"
                        >
                          <RefreshCw size={13} /> Restock
                        </button>
                        <button 
                          className="btn-icon" 
                          style={{ width: '32px', height: '32px', color: 'var(--accent-rose)' }}
                          onClick={() => onDeleteProduct(product.id)}
                          title="Delete Product"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                    No products matched your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
