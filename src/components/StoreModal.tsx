import React, { useState, useEffect } from 'react';
import type { StoreItem } from '../types';

interface StoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (store: Omit<StoreItem, 'id' | 'updatedAt'> & { id?: string }) => void;
  editingStore: StoreItem | null;
}

export const StoreModal: React.FC<StoreModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingStore,
}) => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    setName(editingStore?.name ?? '');
    setAddress(editingStore?.address ?? '');
  }, [editingStore, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedAddress = address.trim();

    if (!trimmedName) {
      alert('店舗名を入力してください。');
      return;
    }
    if (!trimmedAddress) {
      alert('住所を入力してください。');
      return;
    }

    onSave({
      id: editingStore?.id,
      name: trimmedName,
      // 入力画面では聞かない項目は、編集時は今の値をそのまま残し、
      // 新規登録時は初期値を使う。
      area: editingStore?.area ?? '',
      address: trimmedAddress,
      storeMapUrl: `https://maps.google.com/?q=${encodeURIComponent(trimmedName + ' ' + trimmedAddress)}`,
      parkingMapUrl: editingStore?.parkingMapUrl,
      drivingMinutes: editingStore?.drivingMinutes ?? 20,
      timeMemos: editingStore?.timeMemos ?? '',
      parkingNotes: editingStore?.parkingNotes ?? '',
      isFavorite: editingStore?.isFavorite ?? false,
    });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(11, 15, 25, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '20px',
    }}>
      <div className="glass-card animate-fade-in" style={{
        width: '100%',
        maxWidth: '440px',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '24px',
        background: 'rgba(18, 24, 38, 0.95)',
        border: '1px solid var(--border-gold)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700 }} className="gold-gradient-text">
            {editingStore ? '店舗メモを編集' : '新規店舗を登録'}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '18px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              店舗名 <span style={{ color: '#f87171' }}>*</span>
            </label>
            <input
              type="text"
              required
              placeholder="例: GINZA LUXE CAFÉ"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              住所 <span style={{ color: '#f87171' }}>*</span>
            </label>
            <input
              type="text"
              required
              placeholder="例: 東京都中央区銀座6-10-1"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-primary)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              キャンセル
            </button>
            <button
              type="submit"
              style={{
                flex: 1,
                background: 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)',
                border: 'none',
                color: '#0b0f19',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)',
              }}
            >
              保存する
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(15, 23, 42, 0.8)',
  border: '1px solid rgba(255, 255, 255, 0.15)',
  borderRadius: 'var(--radius-sm)',
  padding: '10px 12px',
  color: 'var(--text-primary)',
  fontSize: '13px',
  outline: 'none',
};
