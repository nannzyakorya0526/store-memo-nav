import React from 'react';
import type { StoreItem, TransportMode } from '../types';

interface StoreCardProps {
  store: StoreItem;
  transportMode: TransportMode;
  walkingMinutes: number;
  desiredArrivalTime: string; // "HH:MM" or ""
  onToggleFavorite: (id: string) => void;
  onEdit: (store: StoreItem) => void;
  onDelete: (id: string) => void;
}

export const StoreCard: React.FC<StoreCardProps> = ({
  store,
  transportMode,
  walkingMinutes,
  desiredArrivalTime,
  onToggleFavorite,
  onEdit,
  onDelete,
}) => {
  // Calculate total travel time in minutes
  const addWalk = transportMode === 'car';
  const totalTravelMins = store.drivingMinutes + (addWalk ? walkingMinutes : 0);

  // Time calculation logic
  let timeDisplayTitle = '';
  let timeDisplayValue = '';

  const calculateTimes = () => {
    if (desiredArrivalTime) {
      // Arrival desired time specified -> calculate leave time
      const [hStr, mStr] = desiredArrivalTime.split(':');
      const arrivalDate = new Date();
      arrivalDate.setHours(parseInt(hStr || '0', 10), parseInt(mStr || '0', 10), 0, 0);

      const leaveDate = new Date(arrivalDate.getTime() - totalTravelMins * 60000);
      const leaveHour = String(leaveDate.getHours()).padStart(2, '0');
      const leaveMin = String(leaveDate.getMinutes()).padStart(2, '0');

      timeDisplayTitle = '家を出るべき時刻';
      timeDisplayValue = `${leaveHour}:${leaveMin}`;
    } else {
      // Unspecified -> calculate arrival time from right now
      const now = new Date();
      const arrivalDate = new Date(now.getTime() + totalTravelMins * 60000);
      const arrHour = String(arrivalDate.getHours()).padStart(2, '0');
      const arrMin = String(arrivalDate.getMinutes()).padStart(2, '0');

      timeDisplayTitle = '今すぐ出発の到着予定';
      timeDisplayValue = `${arrHour}:${arrMin}`;
    }
  };

  calculateTimes();

  return (
    <div className="glass-card glass-card-interactive animate-fade-in" style={{
      padding: '16px',
      margin: '0 20px 16px 20px',
      position: 'relative',
      borderLeft: store.isFavorite ? '4px solid var(--accent-gold)' : '1px solid var(--border-glass)',
    }}>
      {/* Top Row: Tag, Name, Favorite */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
            {store.area && (
              <span style={{
                background: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                color: 'var(--accent-gold-light)',
                padding: '2px 8px',
                borderRadius: '10px',
                fontSize: '10px',
                fontWeight: 600,
              }}>
                {store.area}
              </span>
            )}
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              車移動: {store.drivingMinutes}分 {addWalk ? `+ 徒歩${walkingMinutes}分` : ''} (計 {totalTravelMins}分)
            </span>
          </div>

          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>
            {store.name}
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            onClick={() => onToggleFavorite(store.id)}
            title={store.isFavorite ? 'お気に入り解除' : 'お気に入り登録'}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
              padding: '2px',
            }}
          >
            {store.isFavorite ? '⭐' : '☆'}
          </button>
        </div>
      </div>

      {/* Prominent Calculated Time Banner */}
      <div style={{
        background: desiredArrivalTime ? 'linear-gradient(135deg, rgba(212, 175, 55, 0.15) 0%, rgba(30, 41, 59, 0.8) 100%)' : 'rgba(30, 41, 59, 0.5)',
        border: desiredArrivalTime ? '1px solid var(--border-gold)' : '1px solid var(--border-glass)',
        borderRadius: 'var(--radius-md)',
        padding: '10px 14px',
        marginBottom: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '18px' }}>{desiredArrivalTime ? '🏃‍♂️' : '🚗'}</span>
          <div>
            <span style={{ fontSize: '11px', color: desiredArrivalTime ? 'var(--accent-gold-light)' : 'var(--text-secondary)', display: 'block', fontWeight: 600 }}>
              {timeDisplayTitle}
            </span>
            <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)' }}>
              {timeDisplayValue}
            </span>
          </div>
        </div>
        <div style={{ textAlign: 'right', fontSize: '11px', color: 'var(--text-secondary)' }}>
          所要時間目安<br />
          <strong style={{ color: 'var(--text-primary)', fontSize: '13px' }}>{totalTravelMins}分</strong>
        </div>
      </div>

      {/* Address */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
        <span>📍</span>
        <span style={{ wordBreak: 'break-all' }}>{store.address}</span>
      </div>

      {/* Time Memos & Parking Notes */}
      {(store.timeMemos || store.parkingNotes) && (
        <div style={{
          background: 'rgba(15, 23, 42, 0.5)',
          borderRadius: 'var(--radius-sm)',
          padding: '10px',
          fontSize: '12px',
          color: 'var(--text-secondary)',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          marginBottom: '12px',
          border: '1px solid rgba(255, 255, 255, 0.04)',
        }}>
          {store.timeMemos && (
            <div>
              <strong style={{ color: 'var(--accent-silver)', display: 'block', marginBottom: '2px' }}>🕒 時間帯別目安メモ</strong>
              <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.4 }}>{store.timeMemos}</p>
            </div>
          )}
          {store.parkingNotes && (
            <div>
              <strong style={{ color: 'var(--accent-gold-light)', display: 'block', marginBottom: '2px', marginTop: store.timeMemos ? '4px' : '0' }}>🅿️ 駐車場・入庫時の注意点</strong>
              <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.4 }}>{store.parkingNotes}</p>
            </div>
          )}
        </div>
      )}

      {/* One-Tap Navigation Buttons */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
        <a
          href={store.storeMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            background: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)',
            color: '#fff',
            borderRadius: 'var(--radius-sm)',
            padding: '10px',
            textAlign: 'center',
            fontSize: '13px',
            fontWeight: 600,
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(56, 189, 248, 0.25)',
          }}
        >
          <span>🧭 店舗へナビ</span>
        </a>

        {store.parkingMapUrl ? (
          <a
            href={store.parkingMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: 1,
              background: 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)',
              color: '#0b0f19',
              borderRadius: 'var(--radius-sm)',
              padding: '10px',
              textAlign: 'center',
              fontSize: '13px',
              fontWeight: 700,
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              boxShadow: '0 4px 12px rgba(212, 175, 55, 0.25)',
            }}
          >
            <span>🅿️ 駐車場入口へナビ</span>
          </a>
        ) : (
          <div style={{
            flex: 1,
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px dashed rgba(255, 255, 255, 0.1)',
            color: 'var(--text-secondary)',
            borderRadius: 'var(--radius-sm)',
            padding: '10px',
            textAlign: 'center',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            駐車場URLなし
          </div>
        )}
      </div>

      {/* Edit & Delete Actions */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid var(--border-glass)', paddingTop: '8px' }}>
        <button
          onClick={() => onEdit(store)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          ✏️ 編集
        </button>
        <button
          onClick={() => {
            if (window.confirm(`「${store.name}」を削除してもよろしいですか？`)) {
              onDelete(store.id);
            }
          }}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#f87171',
            fontSize: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          🗑️ 削除
        </button>
      </div>
    </div>
  );
};
