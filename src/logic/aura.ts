import type {AuraTier, Moment} from '../types';

/** Everyone starts with a little aura. Nobody starts as an NPC by force. */
export const BASE_AURA = 1000;

export const tiers: AuraTier[] = [
  {key: 'finalBoss', title: 'Final Boss', emoji: '👑', min: 20000},
  {key: 'farmer', title: 'Aura Farmer', emoji: '🌾', min: 10000},
  {key: 'mainCharacter', title: 'Main Character', emoji: '🎬', min: 6000},
  {key: 'sidequest', title: 'Side Quest Hero', emoji: '🗡️', min: 3000},
  {key: 'background', title: 'Background Character', emoji: '🚶', min: 1000},
  {key: 'npc', title: 'NPC Energy', emoji: '🤖', min: 0},
  {key: 'cursed', title: 'Aura Debt', emoji: '💀', min: Number.NEGATIVE_INFINITY},
];

export function totalAura(moments: Moment[]): number {
  return BASE_AURA + moments.reduce((sum, m) => sum + m.points, 0);
}

export function tierFor(total: number): AuraTier {
  return tiers.find(t => total >= t.min) ?? tiers[tiers.length - 1];
}

/** Aura needed to reach the next tier, or null if already maxed. */
export function nextTierGap(total: number): {tier: AuraTier; gap: number} | null {
  const current = tierFor(total);
  const idx = tiers.indexOf(current);
  if (idx <= 0) {
    return null;
  }
  const next = tiers[idx - 1];
  return {tier: next, gap: next.min - total};
}

export function formatPoints(points: number): string {
  const sign = points > 0 ? '+' : points < 0 ? '−' : '';
  return `${sign}${Math.abs(points).toLocaleString('en-US')}`;
}

export function formatTotal(total: number): string {
  return total.toLocaleString('en-US');
}

function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export function isSameDay(a: number, b: number): boolean {
  return dayKey(a) === dayKey(b);
}

/** Sum of points logged today. */
export function todaysAura(moments: Moment[], now: number = Date.now()): number {
  return moments
    .filter(m => isSameDay(m.ts, now))
    .reduce((sum, m) => sum + m.points, 0);
}

/**
 * Consecutive-day logging streak. Counts backwards from today; a streak
 * survives if the most recent log was today or yesterday.
 */
export function streak(moments: Moment[], now: number = Date.now()): number {
  if (moments.length === 0) {
    return 0;
  }
  const days = new Set(moments.map(m => dayKey(m.ts)));
  const DAY_MS = 24 * 60 * 60 * 1000;
  let cursor = now;
  if (!days.has(dayKey(cursor))) {
    cursor -= DAY_MS;
    if (!days.has(dayKey(cursor))) {
      return 0;
    }
  }
  let count = 0;
  while (days.has(dayKey(cursor))) {
    count += 1;
    cursor -= DAY_MS;
  }
  return count;
}

export function biggestW(moments: Moment[]): Moment | null {
  const ws = moments.filter(m => m.points > 0);
  if (ws.length === 0) {
    return null;
  }
  return ws.reduce((best, m) => (m.points > best.points ? m : best));
}

export function biggestL(moments: Moment[]): Moment | null {
  const ls = moments.filter(m => m.points < 0);
  if (ls.length === 0) {
    return null;
  }
  return ls.reduce((worst, m) => (m.points < worst.points ? m : worst));
}
