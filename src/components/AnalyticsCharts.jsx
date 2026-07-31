import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { SALES_TIMELINE, REVENUE_BY_CATEGORY } from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function AnalyticsCharts({ theme }) {
  const [timeframe, setTimeframe] = useState('24h');

  const textColor = theme === 'dark' ? '#9CA3AF' : '#64748B';
  const gridColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)';

  // Sales Trend Line Chart Config
  const lineChartData = {
    labels: SALES_TIMELINE.labels,
    datasets: [
      {
        label: 'Today Revenue ($)',
        data: SALES_TIMELINE.datasets.today,
        borderColor: '#3B82F6',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(59, 130, 246, 0.28)');
          gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)');
          return gradient;
        },
        fill: true,
        tension: 0.38,
        pointBackgroundColor: '#3B82F6',
        pointBorderColor: '#FFF',
        pointHoverRadius: 6,
        borderWidth: 2.5
      },
      {
        label: 'Yesterday ($)',
        data: SALES_TIMELINE.datasets.yesterday,
        borderColor: theme === 'dark' ? '#374151' : '#CBD5E1',
        borderDash: [5, 5],
        fill: false,
        tension: 0.38,
        pointRadius: 0,
        borderWidth: 2
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          color: textColor,
          boxWidth: 12,
          usePointStyle: true,
          font: { family: 'Plus Jakarta Sans', size: 12 }
        }
      },
      tooltip: {
        backgroundColor: theme === 'dark' ? '#1E293B' : '#0F172A',
        titleFont: { family: 'Plus Jakarta Sans', size: 13, weight: 'bold' },
        bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context) => ` ${context.dataset.label}: $${context.raw.toLocaleString()}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: textColor, font: { family: 'Plus Jakarta Sans', size: 11 } }
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: textColor,
          font: { family: 'Plus Jakarta Sans', size: 11 },
          callback: (value) => '$' + (value / 1000) + 'k'
        }
      }
    }
  };

  // Category Doughnut Chart Config
  const doughnutData = {
    labels: REVENUE_BY_CATEGORY.labels,
    datasets: [
      {
        data: REVENUE_BY_CATEGORY.data,
        backgroundColor: [
          theme === 'dark' ? '#F8FAFC' : '#0F172A',
          '#3B82F6',
          '#10B981',
          '#F59E0B',
          '#6366F1'
        ],
        borderWidth: 0,
        hoverOffset: 6
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: textColor,
          boxWidth: 10,
          usePointStyle: true,
          padding: 14,
          font: { family: 'Plus Jakarta Sans', size: 11 }
        }
      },
      tooltip: {
        backgroundColor: theme === 'dark' ? '#1E293B' : '#0F172A',
        callbacks: {
          label: (context) => ` ${context.label}: $${context.raw.toLocaleString()}`
        }
      }
    },
    cutout: '72%'
  };

  return (
    <div className="charts-grid">
      {/* Revenue & Sales Flow */}
      <div className="card chart-card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Sales Revenue Velocity</h3>
            <p className="card-subtitle">Real-time revenue pacing compared to previous period</p>
          </div>
          <div style={{ display: 'flex', gap: '0.25rem', backgroundColor: 'var(--bg-surface-elevated)', padding: '0.2rem', borderRadius: 'var(--radius-sm)' }}>
            {['24h', '7d', '30d'].map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                style={{
                  border: 'none',
                  padding: '0.25rem 0.65rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  backgroundColor: timeframe === t ? 'var(--bg-surface)' : 'transparent',
                  color: timeframe === t ? 'var(--text-heading)' : 'var(--text-muted)',
                  boxShadow: timeframe === t ? 'var(--shadow-sm)' : 'none'
                }}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="chart-wrapper">
          <Line data={lineChartData} options={lineChartOptions} />
        </div>
      </div>

      {/* Revenue by Category */}
      <div className="card chart-card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Category Breakdown</h3>
            <p className="card-subtitle">Revenue share by retail vertical</p>
          </div>
        </div>
        <div className="chart-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
}
