import React from 'react';
import { X, Mail, MapPin, Award, ShoppingBag, DollarSign } from 'lucide-react';

export default function CustomerModal({ customer, onClose, orders = [] }) {
  if (!customer) return null;

  const customerOrders = orders.filter(o => 
    o.customerEmail?.toLowerCase() === customer.email?.toLowerCase() ||
    o.customerName?.toLowerCase() === customer.name?.toLowerCase()
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Customer Details
            </div>
            <h2 className="serif-title" style={{ fontSize: '1.4rem' }}>
              {customer.name}
            </h2>
          </div>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="modal-body">
          {/* Customer Profile Card */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: 'var(--bg-surface-elevated)', borderRadius: 'var(--radius-lg)' }}>
            <img 
              src={customer.avatar} 
              alt={customer.name}
              style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{customer.name}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Mail size={14} /> {customer.email}
              </div>
              <div style={{ marginTop: '0.4rem' }}>
                <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>
                  <Award size={12} /> {customer.status}
                </span>
              </div>
            </div>
          </div>

          {/* Stats Overview */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="card" style={{ padding: '1rem' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', uppercase: true }}>Lifetime Spending</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--accent-emerald)', marginTop: '0.2rem' }}>
                ${customer.totalSpent.toFixed(2)}
              </div>
            </div>
            <div className="card" style={{ padding: '1rem' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', uppercase: true }}>Total Orders</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.2rem' }}>
                {customer.ordersCount} orders
              </div>
            </div>
          </div>

          {/* Order History */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Order History ({customerOrders.length})
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {customerOrders.length > 0 ? (
                customerOrders.map(order => (
                  <div key={order.id} className="card" style={{ padding: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{order.id}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.date} • {order.itemsCount} items</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>${typeof order.total === 'number' ? order.total.toFixed(2) : order.total}</div>
                      <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>{order.status}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  No recent order records attached to this profile.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <a href={`mailto:${customer.email}`} className="btn btn-primary" style={{ textDecoration: 'none' }}>
            <Mail size={15} /> Send Email
          </a>
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
