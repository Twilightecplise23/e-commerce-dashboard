import React, { useState } from 'react';
import { X, ShoppingBag, Plus } from 'lucide-react';

export default function NewOrderModal({ onClose, onAddOrder, products = [] }) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card (Visa)');
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !shippingAddress) return;

    const prod = products.find(p => p.id === selectedProductId) || products[0] || { name: 'Custom Product', price: 150.00 };
    const totalAmount = prod.price * quantity;

    const newOrder = {
      id: `ORD-${Math.floor(9000 + Math.random() * 999)}`,
      customerName,
      customerEmail,
      customerAvatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80`,
      itemsCount: quantity,
      total: totalAmount,
      paymentMethod,
      status: 'Processing',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      shippingAddress,
      items: [
        { name: prod.name, price: prod.price, qty: quantity }
      ]
    };

    onAddOrder(newOrder);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card" style={{ width: '100%', maxWidth: '540px', margin: 'auto', zIndex: 60 }} onClick={(e) => e.stopPropagation()}>
        <div className="card-header" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div>
            <h3 className="card-title"><ShoppingBag size={18} /> Create Manual Order</h3>
            <p className="card-subtitle">Generate a manual fulfillment transaction</p>
          </div>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Customer Name *</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Liam Hemsworth"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Customer Email *</label>
              <input 
                type="email" 
                required
                placeholder="e.g. liam@example.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Shipping Address *</label>
            <input 
              type="text" 
              required
              placeholder="e.g. 500 Fifth Avenue, New York, NY 10110"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Select Catalog Product</label>
              <select 
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} (${p.price.toFixed(2)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Quantity</label>
              <input 
                type="number" 
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Payment Method</label>
            <select 
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
            >
              <option value="Credit Card (Visa)">Credit Card (Visa)</option>
              <option value="Apple Pay">Apple Pay</option>
              <option value="PayPal">PayPal</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary"><Plus size={16} /> Place Order</button>
          </div>
        </form>
      </div>
    </div>
  );
}
