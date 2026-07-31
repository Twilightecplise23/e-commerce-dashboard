import React, { useState } from 'react';
import { Settings, Save, Shield, Bell, DollarSign, CheckCircle2 } from 'lucide-react';

export default function SettingsView({ settings, onSaveSettings }) {
  const [formData, setFormData] = useState(settings);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(formData);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
      <div className="card-header">
        <div>
          <h2 className="serif-title" style={{ fontSize: '1.6rem' }}>Store Administration Settings</h2>
          <p className="card-subtitle">Configure store parameters, tax rates, currencies, and alert thresholds</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* General Store Info */}
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: '1rem' }}><Settings size={18} /> General Store Identity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Store Name</label>
              <input 
                type="text" 
                value={formData.storeName}
                onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Support Email Address</label>
              <input 
                type="email" 
                value={formData.storeEmail}
                onChange={(e) => setFormData({ ...formData, storeEmail: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
          </div>
        </div>

        {/* Financial & Inventory Parameters */}
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: '1rem' }}><DollarSign size={18} /> Financial & Stock Configurations</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Base Currency</label>
              <select 
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              >
                <option value="USD ($)">USD ($)</option>
                <option value="EUR (€)">EUR (€)</option>
                <option value="GBP (£)">GBP (£)</option>
                <option value="AUD ($)">AUD ($)</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Default Tax Rate (%)</label>
              <input 
                type="number" 
                step="0.1"
                value={formData.taxRate}
                onChange={(e) => setFormData({ ...formData, taxRate: parseFloat(e.target.value) || 0 })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Low Stock Alert Threshold</label>
              <input 
                type="number" 
                value={formData.lowStockThreshold}
                onChange={(e) => setFormData({ ...formData, lowStockThreshold: parseInt(e.target.value, 10) || 5 })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', marginTop: '0.35rem' }}
              />
            </div>
          </div>
        </div>

        {/* Notifications & Automation */}
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: '1rem' }}><Bell size={18} /> Automated Notifications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input 
                type="checkbox" 
                checked={formData.orderNotifications}
                onChange={(e) => setFormData({ ...formData, orderNotifications: e.target.checked })}
                style={{ width: '18px', height: '18px', accentColor: 'var(--accent-blue)' }}
              />
              Send instant email alerts for high-value orders (&gt;$500)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input 
                type="checkbox" 
                checked={formData.stockAlerts}
                onChange={(e) => setFormData({ ...formData, stockAlerts: e.target.checked })}
                style={{ width: '18px', height: '18px', accentColor: 'var(--accent-blue)' }}
              />
              Notify inventory managers when stock drops below threshold
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input 
                type="checkbox" 
                checked={formData.dailyReports}
                onChange={(e) => setFormData({ ...formData, dailyReports: e.target.checked })}
                style={{ width: '18px', height: '18px', accentColor: 'var(--accent-blue)' }}
              />
              Generate automated daily executive briefing at midnight
            </label>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.95rem' }}>
            <Save size={18} /> Save Administrative Settings
          </button>
        </div>
      </form>
    </div>
  );
}
