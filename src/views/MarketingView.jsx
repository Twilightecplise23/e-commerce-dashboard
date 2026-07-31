import React from 'react';
import { Tag, Plus, CheckCircle2, XCircle } from 'lucide-react';

export default function MarketingView({ promotions, onAddPromoClick, onTogglePromoStatus }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="card-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="serif-title" style={{ fontSize: '1.6rem' }}>Promotions & Discount Campaigns</h2>
          <p className="card-subtitle">Manage coupon codes, checkout discounts, and marketing offers</p>
        </div>
        <button className="btn btn-primary" onClick={onAddPromoClick}>
          <Plus size={16} /> Create Coupon Code
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Coupon Code</th>
                <th>Discount Value</th>
                <th>Type</th>
                <th>Times Used</th>
                <th>Expiration Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Toggle Status</th>
              </tr>
            </thead>
            <tbody>
              {promotions.map(promo => (
                <tr key={promo.id}>
                  <td style={{ fontWeight: 700, fontFamily: 'monospace', fontSize: '0.95rem', color: 'var(--accent-blue)' }}>
                    {promo.code}
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{promo.discount}</td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{promo.type}</td>
                  <td>{promo.usageCount.toLocaleString()} uses</td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{promo.expiresDate}</td>
                  <td>
                    {promo.status === 'Active' ? (
                      <span className="badge badge-success"><CheckCircle2 size={13} /> Active</span>
                    ) : (
                      <span className="badge badge-danger"><XCircle size={13} /> Expired / Disabled</span>
                    )}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      className="btn btn-secondary" 
                      style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
                      onClick={() => onTogglePromoStatus(promo.id)}
                    >
                      {promo.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
