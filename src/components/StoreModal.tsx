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
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [storeMapUrl, setStoreMapUrl] = useState('');
  const [parkingMapUrl, setParkingMapUrl] = useState('');
  const [drivingMinutes, setDrivingMinutes] = useState(20);
  const [timeMemos, setTimeMemos] = useState('');
  const [parkingNotes, setParkingNotes] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (editingStore) {
      setName(editingStore.name);
      setArea(editingStore.area);
      setAddress(editingStore.address);
      setStoreMapUrl(editingStore.storeMapUrl);
      setParkingMapUrl(editingStore.parkingMapUrl || '');
      setDrivingMinutes(editingStore.drivingMinutes);
      setTimeMemos(editingStore.timeMemos);
      setParkingNotes(editingStore.parkingNotes);
      setIsFavorite(editingStore.isFavorite);
    } else {
      setName('');
      setArea('');
      setAddress('');
      setStoreMapUrl('');
      setParkingMapUrl('');
      setDrivingMinutes(20);
      setTimeMemos('');
      setParkingNotes('');
      setIsFavorite(false);
    }
  }, [editingStore, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('店舗名を入力してください。');
      return;
    }

    onSave({
      id: editingStore ? editingStore.id : undefined,
      name,
      area,
      address,
      storeMapUrl: storeMapUrl || `https://maps.google.com/?q=${encodeURIComponent(name + ' ' + address)}`,
      parkingMapUrl: parkingMapUrl.trim() ? parkingMapUrl : undefined,
      drivingMinutes: Number(drivingMinutes) || 0,
      timeMemos,
      parkingNotes,
      isFavorite,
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
          {/* Store Name */}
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

          {/* Area / Tag */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              エリア／タグ
            </label>
            <input
              type="text"
              placeholder="例: 銀座・有楽町 / カフェ"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Address */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              住所
            </label>
            <input
              type="text"
              placeholder="例: 東京都中央区銀座6-10-1"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Store Google Maps URL */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              店舗のGoogleマップURL
            </label>
            <input
              type="url"
              placeholder="https://maps.google.com/..."
              value={storeMapUrl}
              onChange={(e) => setStoreMapUrl(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Parking Entrance Google Maps URL */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              駐車場入口のGoogleマップURL（任意）
            </label>
            <input
              type="url"
              placeholder="https://maps.google.com/..."
              value={parkingMapUrl}
              onChange={(e) => setParkingMapUrl(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Driving Minutes */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              車での基本所要時間（分）
            </label>
            <input
              type="number"
              min="0"
              max="300"
              value={drivingMinutes}
              onChange={(e) => setDrivingMinutes(Number(e.target.value))}
              style={inputStyle}
            />
          </div>

          {/* Time Memos */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              時間帯別の目安メモ（平日朝・日中・土日など）
            </label>
            <textarea
              rows={3}
              placeholder="例: 平日日中はスムーズ。土日夕方は周辺混雑 (+15分)"
              value={timeMemos}
              onChange={(e) => setTimeMemos(e.target.value)}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          {/* Parking Notes */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              駐車場・入庫時の注意点メモ
            </label>
            <textarea
              rows={3}
              placeholder="例: 機械式車高制限1.55mまで。裏手エントランスから入庫"
              value={parkingNotes}
              onChange={(e) => setParkingNotes(e.target.value)}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          {/* Favorite Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <input
              type="checkbox"
              id="isFavorite"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: '#d4af37', cursor: 'pointer' }}
            />
            <label htmlFor="isFavorite" style={{ fontSize: '13px', cursor: 'pointer', color: 'var(--text-primary)' }}>
              ⭐ お気に入り（優先ピン留め）にする
            </label>
          </div>

          {/* Action Buttons */}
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
