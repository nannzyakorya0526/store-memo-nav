import type { StoreItem } from './types';

export const INITIAL_STORES: StoreItem[] = [
  {
    id: 'sample-1',
    name: 'GINZA LUXE CAFÉ (銀座ラグジュアリーカフェ)',
    area: '銀座・有楽町 / カフェ',
    address: '東京都中央区銀座6-10-1',
    storeMapUrl: 'https://maps.google.com/?q=東京都中央区銀座6-10-1',
    parkingMapUrl: 'https://maps.google.com/?q=銀座6丁目駐車場入口',
    drivingMinutes: 25,
    timeMemos: '平日日中: スムーズ (15-20分)\n土日祝夕方: 中央通り歩行者天国周辺で混雑 (+15分)',
    parkingNotes: '地下駐車場あり。機械式のため車高制限1.55mまで。入庫時は裏手のエントランスから。',
    isFavorite: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sample-2',
    name: 'AOYAMA DESIGN MARKET (青山デザインマーケット)',
    area: '青山・表参道 / インテリア',
    address: '東京都港区南青山5-5-24',
    storeMapUrl: 'https://maps.google.com/?q=東京都港区南青山5-5-24',
    parkingMapUrl: 'https://maps.google.com/?q=南青山5丁目コインパーキング',
    drivingMinutes: 35,
    timeMemos: '平日朝: 首都高出口付近渋滞あり\n休日昼: 青山通り混雑注意',
    parkingNotes: '専用駐車場なし。提携コインパーキング（タイムズ南青山第5）が徒歩2分にあり。',
    isFavorite: false,
    updatedAt: new Date().toISOString(),
  },
];
