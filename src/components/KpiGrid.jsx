import React from 'react';
import { DollarSign, ShoppingBag, TrendingUp, Percent, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function KpiGrid({ orders = [] }) {
  // Compute dynamic metrics from active orders array
  const totalRevenue = orders.reduce((sum, o) => {
    const amt = typeof o.total === 'number' ? o.total : parseFloat(String(o.total).replace(/[^0-9.-]+/g, '')) || 0;
    return sum + amt;
  }, 0);

  const totalOrdersCount = orders.length;
  const avgOrderValue = totalOrdersCount > 0 ? totalRevenue / totalOrdersCount : 0;
  const conversionRate = 3.64; // Benchmark rate

  const metrics = [
    {
      id: 'revenue',
      title: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: '+14.2%',
      isPositive: true,
      period: 'vs last period',
      icon: DollarSign,
      color: 'var(--accent-emerald)',
      bgColor: 'var(--accent-emerald-bg)'
    },
    {
      id: 'orders',
      title: 'Total Orders',
      value: totalOrdersCount.toLocaleString(),
      change: '+8.5%',
      isPositive: true,
      period: 'vs last period',
      icon: ShoppingBag,
      color: 'var(--accent-blue)',
      bgColor: 'var(--accent-blue-bg)'
    },
    {
      id: 'aov',
      title: 'Avg Order Value',
      value: `$${avgOrderValue.toFixed(2)}`,
      change: '+3.1%',
      isPositive: true,
      period: 'vs last period',
      icon: TrendingUp,
      color: 'var(--accent-indigo)',
      bgColor: 'rgba(99, 102, 241, 0.12)'
    },
    {
      id: 'conversion',
      title: 'Conversion Rate',
      value: `${conversionRate}%`,
      change: '-0.4%',
      isPositive: false,
      period: 'vs last period',
      icon: Percent,
      color: 'var(--accent-amber)',
      bgColor: 'var(--accent-amber-bg)'
    }
  ];

  return (
    <div className="kpi-grid">
      {metrics.map((kpi) => {
        const IconComponent = kpi.icon;
        const TrendIcon = kpi.isPositive ? ArrowUpRight : ArrowDownRight;

        return (
          <div key={kpi.id} className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-title">{kpi.title}</span>
              <div 
                className="kpi-icon" 
                style={{ backgroundColor: kpi.bgColor, color: kpi.color }}
              >
                <IconComponent size={20} />
              </div>
            </div>

            <div className="kpi-value">{kpi.value}</div>

            <div className="kpi-footer">
              <span className={`trend-badge ${kpi.isPositive ? 'trend-positive' : 'trend-negative'}`}>
                <TrendIcon size={14} />
                {kpi.change}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>{kpi.period}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
