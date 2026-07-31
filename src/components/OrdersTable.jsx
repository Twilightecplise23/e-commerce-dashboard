import React, { useState } from 'react';
import { Search, Download, Eye, Plus } from 'lucide-react';

export default function OrdersTable({ orders = [], onSelectOrder, externalSearchQuery, onOpenNewOrder, onUpdateOrderStatus }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  const query = externalSearchQuery || localSearch;

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const name = order.customerName || order.customer?.name || '';
    const email = order.customerEmail || order.customer?.email || '';
    const matchesSearch = 
      order.id.toLowerCase().includes(query.toLowerCase()) ||
      name.toLowerCase().includes(query.toLowerCase()) ||
      email.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["Order ID,Customer,Email,Total,Status,Date"]
        .concat(filteredOrders.map(o => `${o.id},"${o.customerName || o.customer?.name}",${o.customerEmail || o.customer?.email},${o.total},${o.status},${o.date}`))
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `e-com-orders-export-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card">
      <div className="card-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 className="card-title">Recent Orders & Fulfillment ({orders.length})</h3>
          <p className="card-subtitle">Real-time store orders & customer fulfillment log</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Status Filter Tabs */}
          <div style={{ display: 'flex', gap: '0.25rem', backgroundColor: 'var(--bg-surface-elevated)', padding: '0.2rem', borderRadius: 'var(--radius-sm)' }}>
            {['All', 'Delivered', 'Processing', 'Shipped', 'Pending', 'Refunded'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                style={{
                  border: 'none',
                  padding: '0.25rem 0.65rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  backgroundColor: statusFilter === status ? 'var(--bg-surface)' : 'transparent',
                  color: statusFilter === status ? 'var(--text-heading)' : 'var(--text-muted)',
                  boxShadow: statusFilter === status ? 'var(--shadow-sm)' : 'none'
                }}
              >
                {status}
              </button>
            ))}
          </div>

          <button className="btn btn-secondary" onClick={handleExportCSV} title="Export CSV">
            <Download size={15} /> Export
          </button>
          
          <button className="btn btn-primary" onClick={onOpenNewOrder}>
            <Plus size={15} /> Create Order
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total Amount</th>
              <th>Payment</th>
              <th>Fulfillment Status</th>
              <th>Date</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => {
                const name = order.customerName || order.customer?.name || 'Guest Customer';
                const email = order.customerEmail || order.customer?.email || '';
                const avatar = order.customerAvatar || order.customer?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80';
                const formattedTotal = typeof order.total === 'number' ? `$${order.total.toFixed(2)}` : order.total;

                return (
                  <tr 
                    key={order.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => onSelectOrder(order)}
                  >
                    <td style={{ fontWeight: 600, color: 'var(--text-heading)' }}>
                      {order.id}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <img 
                          src={avatar} 
                          alt={name}
                          style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{order.itemsCount} {order.itemsCount === 1 ? 'item' : 'items'}</td>
                    <td style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{formattedTotal}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.825rem' }}>{order.paymentMethod}</td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <select 
                        value={order.status}
                        onChange={(e) => onUpdateOrderStatus(order.id, e.target.value)}
                        style={{
                          padding: '0.25rem 0.5rem',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          border: '1px solid var(--border-color)',
                          backgroundColor: 'var(--bg-surface-elevated)',
                          color: 'var(--text-heading)',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Delivered">Delivered</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Pending">Pending</option>
                        <option value="Refunded">Refunded</option>
                      </select>
                    </td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.date}</td>
                    <td style={{ textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                      <button 
                        className="btn-icon" 
                        style={{ width: '32px', height: '32px' }}
                        onClick={() => onSelectOrder(order)}
                        title="View Details"
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No orders found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
