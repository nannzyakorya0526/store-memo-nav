export type TransportMode = 'car' | 'train';

export interface StoreItem {
  id: string;
  name: string;
  area: string;          // エリア／タグ
  address: string;       // 住所
  storeMapUrl: string;   // 店舗のGoogleマップURL
  parkingMapUrl?: string; // 駐車場入口のGoogleマップURL（任意）
  drivingMinutes: number; // 車での基本所要時間（分）
  timeMemos: string;     // 時間帯別の目安メモ（平日朝・日中・土日など）
  parkingNotes: string;  // 駐車場・入庫時の注意点メモ
  isFavorite: boolean;   // お気に入りピン留め
  updatedAt: string;     // 更新日時 (ISO string)
}

export interface AppSettings {
  walkingMinutes: number; // 自宅から駐車場までの徒歩移動時間（デフォルト10分）
}
