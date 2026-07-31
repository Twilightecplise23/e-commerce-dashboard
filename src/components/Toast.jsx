import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)' }} />;
      case 'error':
        return <AlertCircle size={18} style={{ color: 'var(--accent-rose)' }} />;
      default:
        return <Info size={18} style={{ color: 'var(--accent-blue)' }} />;
    }
  };

  return (
    <div 
      className="card"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.85rem 1.25rem',
        boxShadow: 'var(--shadow-xl)',
        borderLeft: `4px solid ${type === 'success' ? 'var(--accent-emerald)' : type === 'error' ? 'var(--accent-rose)' : 'var(--accent-blue)'}`,
        animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {getIcon()}
      <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-heading)' }}>
        {message}
      </span>
      <button 
        className="btn-icon" 
        style={{ width: '24px', height: '24px', borderWidth: 0 }}
        onClick={onClose}
      >
        <X size={14} />
      </button>
    </div>
  );
}
