export type StatKey = 'nyawa' | 'kewarasan' | 'baterai' | 'gengsi';

export type Stats = Record<StatKey, number>;

export type StatEffects = Partial<Record<StatKey, number>>;

export type CharacterIllustrationId =
  | 'mahasiswa_panik'
  | 'monyet_lokal'
  | 'kepiting_tropis'
  | 'dosbing_kelapa'
  | 'laptop_ngebul'
  | 'boba_mistis'
  | 'badai_tropis'
  | 'kapal_botol'
  | 'hantu_notif'
  | 'tim_sar'
  | 'koper_skincare'
  | 'burung_camar';

export interface CardChoice {
  label: string;
  shortStamp: string;
  effects: StatEffects;
  reaction: string;
}

export interface EventCard {
  id: string;
  characterName: string;
  illustration: CharacterIllustrationId;
  accentBg: string;
  text: string;
  left: CardChoice;
  right: CardChoice;
  /** Optional exact turn number (1..30) when this card MUST appear */
  milestoneTurn?: number;
  /** Marks cards that offer meaningful battery recovery for early-game fairness */
  hasBatteryCharge?: boolean;
}

export interface Major {
  id: 'it' | 'dkv' | 'manajemen';
  name: string;
  tagline: string;
  perk: string;
  badgeColor: string;
  stats: Stats;
}

export interface EmergencyItem {
  id: 'boba' | 'almamater' | 'powerbank';
  name: string;
  shortName: string;
  description: string;
  reaction: string;
  effects: StatEffects;
  bgColor: string;
}

export type EndingCategory = 'win' | 'gameover';

export interface Ending {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: EndingCategory;
  illustration: CharacterIllustrationId;
  accentBg: string;
  triggerHint: string;
  statKey?: StatKey;
  triggerType?: 'zero' | 'max' | 'highest';
}

export type GameScreen = 'START' | 'PLAYING' | 'ENDING';

export interface DiscoveredEndingRecord {
  id: string;
  count: number;
  firstDiscoveredAt: string;
}
