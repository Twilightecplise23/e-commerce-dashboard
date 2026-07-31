import React from 'react';
import { X, CheckCircle2, Clock, Truck, ShieldCheck, Printer, Mail, MapPin } from 'lucide-react';

export default function OrderModal({ order, onClose, onUpdateStatus }) {
  if (!order) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Order Record
            </div>
            <h2 className="serif-title" style={{ fontSize: '1.4rem' }}>
              {order.id}
            </h2>
          </div>
          <button className="btn-icon" onClick={onClose} title="Close drawer">
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* Status & Summary Card */}
          <div className="card" style={{ backgroundColor: 'var(--bg-surface-elevated)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status:</span>
                <div style={{ marginTop: '0.25rem' }}>
                  <span className="badge badge-success" style={{ fontSize: '0.85rem' }}>{order.status}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Amount:</span>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                  {order.total}
                </div>
              </div>
            </div>
          </div>

          {/* Customer Details */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Customer Profile
            </h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
              <img 
                src={order.customer.avatar} 
                alt={order.customer.name}
                style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{order.customer.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.825rem' }}>
                  <Mail size={14} /> {order.customer.email}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', backgroundColor: 'var(--bg-surface-elevated)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
              <MapPin size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--text-heading)' }} />
              <div>
                <strong style={{ color: 'var(--text-heading)' }}>Shipping Address:</strong><br />
                {order.shippingAddress}
              </div>
            </div>
          </div>

          {/* Payment & Security */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Payment Information
            </h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Payment Gateway</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{order.paymentMethod}</span>
            </div>
          </div>

          {/* Fulfillment Timeline */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Fulfillment Timeline
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', borderLeft: '2px solid var(--border-color)', paddingLeft: '1rem', marginLeft: '0.5rem' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Order Placed</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.date}</div>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Payment Authorized</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.date}</div>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--accent-emerald)' }}>Dispatched via Express Courier</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tracking # TRK-98421049</div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => window.print()}>
            <Printer size={15} />
            <span>Print Invoice</span>
          </button>
          <button className="btn btn-primary" onClick={onClose}>
            <span>Done</span>
          </button>
        </div>
      </div>
    </div>
  );
}
