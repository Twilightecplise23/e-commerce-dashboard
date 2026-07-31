import React, { useState } from 'react';
import { X, Tag, Plus } from 'lucide-react';

export default function NewPromoModal({ onClose, onAddPromo }) {
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState('');
  const [type, setType] = useState('Percentage');
  const [expiresDate, setExpiresDate] = useState('2026-12-31');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code || !discount) return;

    const newPromo = {
      id: `PROMO-${Math.floor(10 + Math.random() * 89)}`,
      code: code.toUpperCase(),
      discount: type === 'Percentage' ? `${discount}% OFF` : `$${discount} OFF`,
      type,
      usageCount: 0,
      status: 'Active',
      expiresDate
    };

    onAddPromo(newPromo);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card" style={{ width: '100%', maxWidth: '480px', margin: 'auto', zIndex: 60 }} onClick={(e) => e.stopPropagation()}>
        <div className="card-header" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div>
            <h3 className="card-title"><Tag size={18} /> Create Promotional Code</h3>
            <p className="card-subtitle">Generate a discount code for marketing campaigns</p>
          </div>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Coupon Code *</label>
            <input 
              type="text" 
              required
              placeholder="e.g. FLASH30"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem', textTransform: 'uppercase' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Discount Type</label>
              <select 
                value={type}
                onChange={(e) => setType(e.target.value)}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              >
                <option value="Percentage">Percentage (%)</option>
                <option value="Fixed Amount">Fixed Amount ($)</option>
                <option value="Shipping">Free Shipping</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Value *</label>
              <input 
                type="text" 
                required
                placeholder="25"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Expiration Date</label>
            <input 
              type="date" 
              value={expiresDate}
              onChange={(e) => setExpiresDate(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary"><Plus size={16} /> Create Coupon</button>
          </div>
        </form>
      </div>
    </div>
  );
}
