import React from 'react';
import { PackageCheck, AlertTriangle, Plus, RefreshCw } from 'lucide-react';

export default function TopProducts({ products = [], onRestock }) {
  const topProductsList = [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 5);

  const getStockBadge = (stock) => {
    if (stock > 10) {
      return (
        <span className="badge badge-success" style={{ fontSize: '0.725rem' }}>
          <PackageCheck size={13} /> In Stock ({stock})
        </span>
      );
    }
    if (stock > 0) {
      return (
        <span className="badge badge-warning" style={{ fontSize: '0.725rem' }}>
          <AlertTriangle size={13} /> Low Stock ({stock})
        </span>
      );
    }
    return (
      <span className="badge badge-danger" style={{ fontSize: '0.725rem' }}>
        Out of Stock (0)
      </span>
    );
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Top Performing Products</h3>
          <p className="card-subtitle">Highest grossing inventory & stock health</p>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product Info</th>
              <th>Category</th>
              <th>Price</th>
              <th>Units Sold</th>
              <th>Stock Level</th>
              <th style={{ textAlign: 'right' }}>Quick Restock</th>
            </tr>
          </thead>
          <tbody>
            {topProductsList.map((product) => (
              <tr key={product.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-heading)' }}>{product.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>SKU: {product.sku}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>{product.category}</td>
                <td style={{ fontWeight: 600 }}>${product.price.toFixed(2)}</td>
                <td>{product.salesCount} units</td>
                <td>{getStockBadge(product.stock)}</td>
                <td style={{ textAlign: 'right' }}>
                  <button 
                    className="btn btn-secondary" 
                    style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                    onClick={() => onRestock(product.id)}
                    title="Add +50 inventory stock"
                  >
                    <Plus size={13} /> Restock (+50)
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
