import React, { useState } from 'react';
import { Search, Bell, Sun, Moon, Calendar, ChevronDown, Plus, ShoppingBag, Package } from 'lucide-react';

export default function Header({ 
  theme, 
  toggleTheme, 
  dateFilter, 
  setDateFilter, 
  searchQuery, 
  setSearchQuery,
  onOpenAddProduct,
  onOpenNewOrder,
  notifications = [],
  onMarkNotificationsRead
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div className="header-branding">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
            <span className="pulse-beacon" title="Real-time data stream active"></span>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', color: 'var(--accent-emerald)', textTransform: 'uppercase' }}>
              Live Retail Ops • Sync Active
            </span>
          </div>
          <h1 className="main-title serif-title">E-Commerce Dashboard</h1>
          <p className="main-subtitle">
            High-performance administrative interface for modern retail businesses.
          </p>
        </div>

        <div className="header-actions">
          {/* Global Search Box */}
          <div className="search-box">
            <Search className="search-icon" size={16} />
            <input 
              type="text" 
              placeholder="Search orders, products, customers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Date Filter Dropdown */}
          <div style={{ position: 'relative' }}>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              style={{
                appearance: 'none',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '0.6rem 2rem 0.6rem 2.2rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'var(--text-main)',
                cursor: 'pointer'
              }}
            >
              <option value="Today">Today</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Year to Date">Year to Date</option>
            </select>
            <Calendar size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <ChevronDown size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
          </div>

          {/* Notifications Bell */}
          <div style={{ position: 'relative' }}>
            <button 
              className="btn-icon" 
              onClick={() => setShowNotifications(!showNotifications)}
              title="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  width: '8px',
                  height: '8px',
                  backgroundColor: 'var(--accent-rose)',
                  borderRadius: '50%'
                }} />
              )}
            </button>

            {showNotifications && (
              <div className="card" style={{
                position: 'absolute',
                right: 0,
                top: '48px',
                width: '340px',
                zIndex: 100,
                boxShadow: 'var(--shadow-xl)',
                padding: '1rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>System Notifications ({notifications.length})</span>
                  {unreadCount > 0 && (
                    <button onClick={onMarkNotificationsRead} style={{ border: 'none', background: 'none', color: 'var(--accent-blue)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 500 }}>
                      Mark read
                    </button>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '260px', overflowY: 'auto' }}>
                  {notifications.map(n => (
                    <div key={n.id} style={{
                      padding: '0.6rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: n.unread ? 'var(--bg-surface-elevated)' : 'transparent',
                      borderLeft: `3px solid ${n.type === 'success' ? 'var(--accent-emerald)' : n.type === 'warning' ? 'var(--accent-amber)' : 'var(--accent-blue)'}`
                    }}>
                      <div style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-heading)' }}>{n.title}</div>
                      <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', margin: '0.15rem 0' }}>{n.message}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)' }}>{n.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Theme Switcher */}
          <button 
            className="btn-icon" 
            onClick={toggleTheme}
            title={theme === 'light' ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Create Order Button */}
          <button className="btn btn-secondary" onClick={onOpenNewOrder}>
            <ShoppingBag size={16} />
            <span>+ New Order</span>
          </button>

          {/* Add Product Action Button */}
          <button className="btn btn-primary" onClick={onOpenAddProduct}>
            <Package size={16} />
            <span>+ Add Product</span>
          </button>
        </div>
      </div>
    </header>
  );
}
