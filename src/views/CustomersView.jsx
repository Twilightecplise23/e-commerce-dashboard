import React, { useState } from 'react';
import { Users, Search, Award, Eye, Mail, MapPin } from 'lucide-react';

export default function CustomersView({ customers, onSelectCustomer }) {
  const [search, setSearch] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="card-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="serif-title" style={{ fontSize: '1.6rem' }}>Customer Directory ({customers.length})</h2>
          <p className="card-subtitle">Manage customer relationships, lifetime value (LTV), and VIP tiers</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="search-box">
          <Search className="search-icon" size={16} />
          <input 
            type="text" 
            placeholder="Search customers by name, email, or city..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '320px' }}
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Location</th>
                <th>Status / Tier</th>
                <th>Total Orders</th>
                <th>Lifetime Spent</th>
                <th>Member Since</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map(customer => (
                <tr key={customer.id} style={{ cursor: 'pointer' }} onClick={() => onSelectCustomer(customer)}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img 
                        src={customer.avatar} 
                        alt={customer.name}
                        style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--text-heading)' }}>{customer.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MapPin size={14} /> {customer.location}
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>
                      <Award size={13} /> {customer.status}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{customer.ordersCount} orders</td>
                  <td style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>
                    ${customer.totalSpent.toFixed(2)}
                  </td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{customer.joinedDate}</td>
                  <td style={{ textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                    <button 
                      className="btn-icon"
                      style={{ width: '32px', height: '32px' }}
                      onClick={() => onSelectCustomer(customer)}
                      title="View Customer Profile"
                    >
                      <Eye size={15} />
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
