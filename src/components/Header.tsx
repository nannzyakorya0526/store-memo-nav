import React from 'react';
import type { TransportMode } from '../types';

interface HeaderProps {
  transportMode: TransportMode;
  onToggleTransportMode: () => void;
  desiredArrivalTime: string; // e.g. "14:30" or ""
  onDesiredArrivalTimeChange: (time: string) => void;
  onOpenSettings: () => void;
  walkingMinutes: number;
}

export const Header: React.FC<HeaderProps> = ({
  transportMode,
  onToggleTransportMode,
  desiredArrivalTime,
  onDesiredArrivalTimeChange,
  onOpenSettings,
  walkingMinutes,
}) => {
  return (
    <header style={{
      padding: '16px 20px',
      borderBottom: '1px solid var(--border-glass)',
      background: 'rgba(15, 23, 42, 0.85)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)',
          }}>
            <span style={{ fontSize: '20px', lineHeight: 1 }}>🧭</span>
          </div>
          <div>
            <h1 className="gold-gradient-text" style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '0.5px' }}>
              店舗メモナビ
            </h1>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '-2px' }}>
              Smart Store & Navigation Memo
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {/* Transport Mode Switcher */}
          <button
            onClick={onToggleTransportMode}
            title={transportMode === 'car' ? '車移動モード (徒歩10分加算)' : '電車移動モード'}
            style={{
              background: transportMode === 'car' ? 'rgba(212, 175, 55, 0.15)' : 'rgba(56, 189, 248, 0.15)',
              border: `1px solid ${transportMode === 'car' ? 'var(--border-gold)' : 'rgba(56, 189, 248, 0.4)'}`,
              borderRadius: '20px',
              padding: '6px 12px',
              color: transportMode === 'car' ? 'var(--accent-gold-light)' : 'var(--accent-blue)',
              fontSize: '12px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <span>{transportMode === 'car' ? '🚗 車移動' : '🚃 電車移動'}</span>
            {transportMode === 'car' && (
              <span style={{ fontSize: '10px', opacity: 0.8, background: 'rgba(212, 175, 55, 0.25)', padding: '1px 5px', borderRadius: '10px' }}>
                +{walkingMinutes}分
              </span>
            )}
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            title="設定・バックアップ"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-glass)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-silver)',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            ⚙️
          </button>
        </div>
      </div>

      {/* Arrival Time Goal Bar */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.5)',
        border: '1px solid var(--border-glass)',
        borderRadius: 'var(--radius-md)',
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '13px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '15px' }}>🎯</span>
          <div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '11px', display: 'block' }}>到着希望時刻</span>
            <span style={{ fontWeight: 600, color: desiredArrivalTime ? 'var(--accent-gold-light)' : 'var(--text-secondary)' }}>
              {desiredArrivalTime ? `${desiredArrivalTime} 着` : '未指定（今すぐ出発想定）'}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <input
            type="time"
            value={desiredArrivalTime}
            onChange={(e) => onDesiredArrivalTimeChange(e.target.value)}
            style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-primary)',
              padding: '4px 8px',
              fontSize: '13px',
              outline: 'none',
              cursor: 'pointer',
            }}
          />
          {desiredArrivalTime && (
            <button
              onClick={() => onDesiredArrivalTimeChange('')}
              title="クリア"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '14px',
                padding: '2px 4px',
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
