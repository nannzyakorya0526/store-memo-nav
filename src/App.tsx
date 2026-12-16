import React, { useState, useEffect } from 'react';
import type { StoreItem, TransportMode, AppSettings } from './types';
import { INITIAL_STORES } from './initialData';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { StoreCard } from './components/StoreCard';
import { StoreModal } from './components/StoreModal';
import { SettingsModal } from './components/SettingsModal';
import { BottomNav } from './components/BottomNav';

const STORAGE_KEY_STORES = 'store_memo_nav_stores_v1';
const STORAGE_KEY_SETTINGS = 'store_memo_nav_settings_v1';
const STORAGE_KEY_MODE = 'store_memo_nav_mode_v1';

export function App() {
  const [stores, setStores] = useState<StoreItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STORES);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load stores from localStorage', e);
    }
    return INITIAL_STORES;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load settings from localStorage', e);
    }
    return { walkingMinutes: 10 };
  });

  const [transportMode, setTransportMode] = useState<TransportMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MODE);
      if (saved === 'car' || saved === 'train') {
        return saved;
      }
    } catch (e) {}
    return 'car';
  });

  const [desiredArrivalTime, setDesiredArrivalTime] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [favoriteOnly, setFavoriteOnly] = useState(false);

  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [editingStore, setEditingStore] = useState<StoreItem | null>(null);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STORES, JSON.stringify(stores));
    } catch (e) {
      console.error('Failed to save stores', e);
    }
  }, [stores]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MODE, transportMode);
    } catch (e) {
      console.error('Failed to save mode', e);
    }
  }, [transportMode]);

  // Extract unique available tags/areas
  const availableTags = React.useMemo(() => {
    const tagsSet = new Set<string>();
    stores.forEach((s) => {
      if (s.area) {
        tagsSet.add(s.area.trim());
      }
    });
    return Array.from(tagsSet);
  }, [stores]);

  // Filter and sort stores
  const filteredStores = React.useMemo(() => {
    return stores
      .filter((store) => {
        const matchesFavorite = !favoriteOnly || store.isFavorite;
        const matchesTag = !selectedTag || store.area.includes(selectedTag);
        const keyword = searchKeyword.toLowerCase();
        const matchesKeyword =
          !keyword ||
          store.name.toLowerCase().includes(keyword) ||
          store.address.toLowerCase().includes(keyword) ||
          store.area.toLowerCase().includes(keyword) ||
          store.timeMemos.toLowerCase().includes(keyword) ||
          store.parkingNotes.toLowerCase().includes(keyword);

        return matchesFavorite && matchesTag && matchesKeyword;
      })
      .sort((a, b) => {
        if (a.isFavorite && !b.isFavorite) return -1;
        if (!a.isFavorite && b.isFavorite) return 1;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
  }, [stores, favoriteOnly, selectedTag, searchKeyword]);

  // Handlers
  const handleToggleTransportMode = () => {
    setTransportMode((prev) => (prev === 'car' ? 'train' : 'car'));
  };

  const handleToggleFavorite = (id: string) => {
    setStores((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isFavorite: !s.isFavorite, updatedAt: new Date().toISOString() } : s))
    );
  };

  const handleDeleteStore = (id: string) => {
    setStores((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSaveStore = (storeData: Omit<StoreItem, 'id' | 'updatedAt'> & { id?: string }) => {
    if (storeData.id) {
      setStores((prev) =>
        prev.map((s) =>
          s.id === storeData.id
            ? { ...s, ...storeData, updatedAt: new Date().toISOString() }
            : s
        )
      );
    } else {
      const newStore: StoreItem = {
        ...storeData,
        id: 'store-' + Date.now(),
        updatedAt: new Date().toISOString(),
      };
      setStores((prev) => [newStore, ...prev]);
    }
  };

  const handleOpenAddModal = () => {
    setEditingStore(null);
    setIsStoreModalOpen(true);
  };

  const handleOpenEditModal = (store: StoreItem) => {
    setEditingStore(store);
    setIsStoreModalOpen(true);
  };

  const handleResetToSample = () => {
    setStores((prev) => [...INITIAL_STORES, ...prev]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', flex: 1 }}>
      <Header
        transportMode={transportMode}
        onToggleTransportMode={handleToggleTransportMode}
        desiredArrivalTime={desiredArrivalTime}
        onDesiredArrivalTimeChange={setDesiredArrivalTime}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        walkingMinutes={settings.walkingMinutes}
      />

      <SearchBar
        searchKeyword={searchKeyword}
        onSearchKeywordChange={setSearchKeyword}
        selectedTag={selectedTag}
        onSelectTag={setSelectedTag}
        availableTags={availableTags}
        favoriteOnly={favoriteOnly}
        onToggleFavoriteOnly={() => setFavoriteOnly((prev) => !prev)}
      />

      {/* Main Store List Container */}
      <main style={{ flex: 1, padding: '12px 0 24px 0' }}>
        {filteredStores.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '48px 20px',
            color: 'var(--text-secondary)',
          }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>📭</div>
            <p style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>店舗が見つかりませんでした</p>
            <p style={{ fontSize: '12px' }}>検索条件を変更するか、新しい店舗を追加してください。</p>
          </div>
        ) : (
          filteredStores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              transportMode={transportMode}
              walkingMinutes={settings.walkingMinutes}
              desiredArrivalTime={desiredArrivalTime}
              onToggleFavorite={handleToggleFavorite}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteStore}
            />
          ))
        )}
      </main>

      <BottomNav
        onOpenAddModal={handleOpenAddModal}
        transportMode={transportMode}
        onToggleTransportMode={handleToggleTransportMode}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
      />

      {/* Modals */}
      <StoreModal
        isOpen={isStoreModalOpen}
        onClose={() => setIsStoreModalOpen(false)}
        onSave={handleSaveStore}
        editingStore={editingStore}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
        stores={stores}
        onImportStores={setStores}
        onResetToSample={handleResetToSample}
      />
    </div>
  );
}

export default App;
