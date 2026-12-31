import type { ModelTier } from '../../types/gallery';

export type DictSubTab = 'pokedex' | 'models' | 'terms' | 'codes';
export type DexVisualMode = 'photo' | 'svg' | 'iec' | 'wiring';

export interface DictNavIntent {
  subTab?: DictSubTab;
  query?: string;
  modelId?: string;
  speciesId?: string;
  nonce: number;
}

export const MODEL_TIERS: ModelTier[] = [
  'Standard',
  'Compact',
  'Heavy Duty',
  'Safety',
  'Ex',
  'IIoT',
];

export const ALPHABET = ['#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

export const SAMPLE_PID_TAGS = [
  'PDT',
  'FIC',
  'LSH',
  'TT',
  'XV',
  'AIT',
  'PSV',
  'WT',
  'LIC',
  'TSL',
];

export function fmtDex(n: number | undefined, fallbackIdx: number): string {
  const num = typeof n === 'number' ? n : fallbackIdx + 1;
  return `#${String(num).padStart(3, '0')}`;
}

export function getBucketLetter(text: string): string {
  const normalized = text
    .trim()
    .replace(/[đĐ]/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
  const ch = normalized[0] || '#';
  return ch >= 'A' && ch <= 'Z' ? ch : '#';
}
