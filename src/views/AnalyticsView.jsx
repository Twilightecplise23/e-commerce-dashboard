import React, { useState } from 'react';
import { BarChart3, Download, TrendingUp, Users, ShoppingCart, DollarSign, ArrowUpRight } from 'lucide-react';
import AnalyticsCharts from '../components/AnalyticsCharts';

export default function AnalyticsView({ theme, orders = [] }) {
  const [reportPeriod, setReportPeriod] = useState('This Month');

  const totalRevenue = orders.reduce((sum, o) => sum + (typeof o.total === 'number' ? o.total : parseFloat(o.total.replace(/[^0-9.-]+/g, '')) || 0), 0);
  const deliveredCount = orders.filter(o => o.status === 'Delivered').length;

  const handleDownloadReport = () => {
    alert(`Downloading ${reportPeriod} Full Financial Analytics Report (PDF format simulation)...`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Banner */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-elevated) 100%)' }}>
        <div>
          <h2 className="serif-title" style={{ fontSize: '1.5rem' }}>Executive Analytics & Revenue Intelligence</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Deep metrics breakdown across channels, categories, and customer cohorts.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <select 
            value={reportPeriod} 
            onChange={(e) => setReportPeriod(e.target.value)}
            style={{ padding: '0.6rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-main)', fontSize: '0.875rem' }}
          >
            <option value="This Week">This Week</option>
            <option value="This Month">This Month</option>
            <option value="Quarter to Date">Quarter to Date</option>
            <option value="Year to Date">Year to Date</option>
          </select>
          <button className="btn btn-primary" onClick={handleDownloadReport}>
            <Download size={16} /> Export Report
          </button>
        </div>
      </div>

      {/* Analytics Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Gross Revenue</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.35rem' }}>
            ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-emerald)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <ArrowUpRight size={15} /> +18.4% vs last period
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Fulfilled Orders</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.35rem' }}>
            {deliveredCount} / {orders.length}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-emerald)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <ArrowUpRight size={15} /> 94.2% Fulfillment rate
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Cart Checkout Rate</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.35rem' }}>
            68.4%
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-emerald)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <ArrowUpRight size={15} /> +2.1% conversion lift
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Repeat Customer Rate</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.35rem' }}>
            42.8%
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            High brand loyalty index
          </div>
        </div>
      </div>

      {/* Main Charts Component */}
      <AnalyticsCharts theme={theme} />
    </div>
  );
}
