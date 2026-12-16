import React from 'react';
import type { TransportMode } from '../types';

interface BottomNavProps {
  onOpenAddModal: () => void;
  transportMode: TransportMode;
  onToggleTransportMode: () => void;
  onOpenSettings: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  onOpenAddModal,
  transportMode,
  onToggleTransportMode,
  onOpenSettings,
}) => {
  return (
    <div style={{
      position: 'sticky',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'rgba(11, 15, 25, 0.9)',
      backdropFilter: 'blur(16px)',
      borderTop: '1px solid var(--border-glass)',
      padding: '12px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 40,
      boxShadow: '0 -10px 25px rgba(0, 0, 0, 0.5)',
    }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <button
          onClick={onToggleTransportMode}
          style={{
            background: transportMode === 'car' ? 'rgba(212, 175, 55, 0.15)' : 'rgba(56, 189, 248, 0.15)',
            border: `1px solid ${transportMode === 'car' ? 'var(--border-gold)' : 'rgba(56, 189, 248, 0.4)'}`,
            borderRadius: 'var(--radius-sm)',
            padding: '8px 12px',
            color: transportMode === 'car' ? 'var(--accent-gold-light)' : 'var(--accent-blue)',
            fontSize: '12px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
          }}
        >
          <span>{transportMode === 'car' ? '🚗 車' : '🚃 電車'}</span>
        </button>

        <button
          onClick={onOpenSettings}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-glass)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 12px',
            color: 'var(--text-secondary)',
            fontSize: '12px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
          }}
        >
          <span>⚙️ 設定</span>
        </button>
      </div>

      {/* Main Thumb-friendly Add Button */}
      <button
        onClick={onOpenAddModal}
        style={{
          background: 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)',
          color: '#0b0f19',
          border: 'none',
          borderRadius: '24px',
          padding: '10px 20px',
          fontSize: '14px',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          boxShadow: '0 4px 15px rgba(212, 175, 55, 0.4)',
          cursor: 'pointer',
        }}
      >
        <span style={{ fontSize: '18px', lineHeight: 1 }}>＋</span>
        <span>店舗を追加</span>
      </button>
    </div>
  );
};
