import type { ActiveTab } from '../types/gallery';

export type DictHashSubTab = 'pokedex' | 'models' | 'terms' | 'codes';

export interface AppUrlState {
  tab?: ActiveTab;
  sub?: DictHashSubTab;
  device?: string;
  model?: string;
  left?: string;
  right?: string;
}

const VALID_TABS = new Set<ActiveTab>(['dictionary', 'gallery', 'global', 'compare', 'panel', 'tools', 'quiz']);
const VALID_SUBS = new Set<DictHashSubTab>(['pokedex', 'models', 'terms', 'codes']);

export function parseHashState(rawHash?: string): AppUrlState {
  const hash = (rawHash ?? (typeof window !== 'undefined' ? window.location.hash : ''))
    .replace(/^#\/?/, '')
    .trim();
  if (!hash) return {};

  const params = new URLSearchParams(hash);
  const out: AppUrlState = {};

  const tab = params.get('tab') as ActiveTab | null;
  if (tab && VALID_TABS.has(tab)) out.tab = tab;

  const sub = params.get('sub') as DictHashSubTab | null;
  if (sub && VALID_SUBS.has(sub)) out.sub = sub;

  const device = params.get('device');
  if (device) out.device = device;

  const model = params.get('model');
  if (model) out.model = model;

  const left = params.get('left');
  if (left) out.left = left;

  const right = params.get('right');
  if (right) out.right = right;

  return out;
}

export function buildHashState(state: AppUrlState): string {
  const params = new URLSearchParams();
  if (state.tab && state.tab !== 'dictionary') params.set('tab', state.tab);
  if (state.sub && state.sub !== 'pokedex') params.set('sub', state.sub);
  if (state.device) params.set('device', state.device);
  if (state.model) params.set('model', state.model);
  if (state.left) params.set('left', state.left);
  if (state.right) params.set('right', state.right);
  const str = params.toString();
  return str ? `#${str}` : '';
}

export function syncHashState(state: AppUrlState, push = false): void {
  if (typeof window === 'undefined') return;
  const nextHash = buildHashState(state);
  const currentHash = window.location.hash;
  if (nextHash === currentHash) return;
  const targetUrl = nextHash || window.location.pathname + window.location.search;
  if (push) {
    window.history.pushState(null, '', targetUrl);
  } else {
    window.history.replaceState(null, '', targetUrl);
  }
}
