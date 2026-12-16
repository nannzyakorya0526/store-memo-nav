import React, { useState } from 'react';
import type { AppSettings, StoreItem } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  stores: StoreItem[];
  onImportStores: (importedStores: StoreItem[]) => void;
  onResetToSample: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  stores,
  onImportStores,
  onResetToSample,
}) => {
  const [walkingMins, setWalkingMins] = useState(settings.walkingMinutes);
  const [importText, setImportText] = useState('');
  const [activeTab, setActiveTab] = useState<'config' | 'backup'>('config');

  if (!isOpen) return null;

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({ walkingMinutes: Number(walkingMins) || 10 });
    alert('設定を保存しました。');
    onClose();
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ settings, stores }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `store_memo_nav_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(importText);
      if (parsed && Array.isArray(parsed.stores)) {
        if (window.confirm(`店舗データ ${parsed.stores.length} 件をインポートします。現在のデータは上書きされますがよろしいですか？`)) {
          onImportStores(parsed.stores);
          if (parsed.settings && typeof parsed.settings.walkingMinutes === 'number') {
            onUpdateSettings(parsed.settings);
          }
          alert('インポートが完了しました。');
          setImportText('');
          onClose();
        }
      } else {
        alert('無効なJSONフォーマットです。「stores」配列が見つかりません。');
      }
    } catch (err) {
      alert('JSONの解析に失敗しました。正しいJSON文字列を入力してください。');
    }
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700 }} className="gold-gradient-text">
            ⚙️ 設定・データ管理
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

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
          <button
            onClick={() => setActiveTab('config')}
            style={{
              flex: 1,
              background: activeTab === 'config' ? 'rgba(212, 175, 55, 0.2)' : 'transparent',
              border: activeTab === 'config' ? '1px solid var(--border-gold)' : '1px solid transparent',
              borderRadius: 'var(--radius-sm)',
              padding: '8px',
              color: activeTab === 'config' ? 'var(--accent-gold-light)' : 'var(--text-secondary)',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            移動設定
          </button>
          <button
            onClick={() => setActiveTab('backup')}
            style={{
              flex: 1,
              background: activeTab === 'backup' ? 'rgba(212, 175, 55, 0.2)' : 'transparent',
              border: activeTab === 'backup' ? '1px solid var(--border-gold)' : '1px solid transparent',
              borderRadius: 'var(--radius-sm)',
              padding: '8px',
              color: activeTab === 'backup' ? 'var(--accent-gold-light)' : 'var(--text-secondary)',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            バックアップ (JSON)
          </button>
        </div>

        {activeTab === 'config' ? (
          <form onSubmit={handleSaveConfig} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                自宅から駐車場までの徒歩移動時間（分）
              </label>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '8px', lineHeight: 1.4 }}>
                「車移動」選択時に、店舗までの車時間へ自動加算される徒歩時間です（デフォルト: 10分）。
              </p>
              <input
                type="number"
                min="0"
                max="120"
                value={walkingMins}
                onChange={(e) => setWalkingMins(Number(e.target.value))}
                style={{
                  width: '100%',
                  background: 'rgba(15, 23, 42, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 12px',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-glass)' }}>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('サンプル初期データを再読み込みしますか？（現在のデータに追加されます）')) {
                    onResetToSample();
                    onClose();
                  }
                }}
                style={{
                  width: '100%',
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#f87171',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                🔄 サンプル店舗データを復元する
              </button>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)',
                border: 'none',
                color: '#0b0f19',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                marginTop: '10px',
              }}
            >
              設定を保存
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <h3 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>JSONエクスポート</h3>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '10px', lineHeight: 1.4 }}>
                登録されているすべての店舗データと設定をJSONファイルとしてダウンロードします。
              </p>
              <button
                onClick={handleExportJson}
                style={{
                  width: '100%',
                  background: 'rgba(56, 189, 248, 0.15)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  color: 'var(--accent-blue)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                💾 JSONファイルをダウンロード
              </button>
            </div>

            <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '16px' }}>
              <h3 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>JSONインポート</h3>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '8px', lineHeight: 1.4 }}>
                バックアップしたJSONデータを下のボックスに貼り付けてインポートできます。
              </p>
              <textarea
                rows={5}
                placeholder="ここにJSONデータを貼り付け..."
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(15, 23, 42, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px',
                  color: 'var(--text-primary)',
                  fontSize: '11px',
                  fontFamily: 'monospace',
                  resize: 'vertical',
                  marginBottom: '10px',
                }}
              />
              <button
                onClick={handleImportJson}
                disabled={!importText.trim()}
                style={{
                  width: '100%',
                  background: importText.trim() ? 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)' : 'rgba(255, 255, 255, 0.05)',
                  border: 'none',
                  color: importText.trim() ? '#0b0f19' : 'var(--text-secondary)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: importText.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                📥 データをインポートする
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
