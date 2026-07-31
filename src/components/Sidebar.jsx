import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  ShoppingBag, 
  Package, 
  Users, 
  Tag, 
  Settings, 
  HelpCircle,
  ExternalLink
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: '12' },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'marketing', label: 'Promotions', icon: Tag },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div className="sidebar-header">
        <div className="brand-logo">E</div>
        <div>
          <h2 className="brand-name">Maison Retail</h2>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', fontWeight: 500 }}>Global Enterprise</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(item.id);
              }}
            >
              <IconComponent size={18} className="nav-icon" />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  fontSize: '0.725rem',
                  fontWeight: 600,
                  padding: '0.15rem 0.5rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'var(--bg-surface-elevated)',
                  color: isActive ? '#FFF' : 'var(--text-muted)'
                }}>
                  {item.badge}
                </span>
              )}
            </a>
          );
        })}
      </nav>

      {/* Store Footer */}
      <div className="sidebar-footer">
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" 
          alt="Admin Avatar" 
          className="user-avatar"
        />
        <div className="user-info" style={{ flex: 1 }}>
          <span className="user-name">Eleanor Vance</span>
          <span className="user-role">Head of Retail Ops</span>
        </div>
        <a 
          href="https://example.com" 
          target="_blank" 
          rel="noreferrer" 
          title="Visit Storefront"
          style={{ color: 'var(--text-muted)' }}
        >
          <ExternalLink size={16} />
        </a>
      </div>
    </aside>
  );
}
