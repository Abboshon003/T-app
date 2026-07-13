import {
  BASE_AURA,
  biggestL,
  biggestW,
  formatPoints,
  formatTotal,
  nextTierGap,
  streak,
  tierFor,
  todaysAura,
  totalAura,
} from '../src/logic/aura';
import type {Moment} from '../src/types';

const DAY_MS = 24 * 60 * 60 * 1000;

function moment(points: number, ts: number): Moment {
  return {id: `${points}-${ts}`, label: 'test', emoji: '✨', points, ts};
}

describe('totalAura', () => {
  it('starts everyone at the base aura', () => {
    expect(totalAura([])).toBe(BASE_AURA);
  });

  it('sums gains and losses on top of the base', () => {
    const now = Date.now();
    expect(totalAura([moment(500, now), moment(-200, now)])).toBe(
      BASE_AURA + 300,
    );
  });
});

describe('tierFor', () => {
  it('maps scores to tiers', () => {
    expect(tierFor(-1).title).toBe('Aura Debt');
    expect(tierFor(0).title).toBe('NPC Energy');
    expect(tierFor(1000).title).toBe('Background Character');
    expect(tierFor(3000).title).toBe('Side Quest Hero');
    expect(tierFor(6000).title).toBe('Main Character');
    expect(tierFor(10000).title).toBe('Aura Farmer');
    expect(tierFor(25000).title).toBe('Final Boss');
  });
});

describe('nextTierGap', () => {
  it('reports the gap to the next tier', () => {
    const next = nextTierGap(1000);
    expect(next?.tier.title).toBe('Side Quest Hero');
    expect(next?.gap).toBe(2000);
  });

  it('returns null at the top tier', () => {
    expect(nextTierGap(50000)).toBeNull();
  });
});

describe('formatting', () => {
  it('signs and groups points', () => {
    expect(formatPoints(1500)).toBe('+1,500');
    expect(formatPoints(-2000)).toBe('−2,000');
    expect(formatPoints(0)).toBe('0');
  });

  it('groups totals', () => {
    expect(formatTotal(12345)).toBe('12,345');
  });
});

describe('todaysAura', () => {
  it('only counts moments from today', () => {
    const now = Date.now();
    const moments = [moment(300, now), moment(999, now - 3 * DAY_MS)];
    expect(todaysAura(moments, now)).toBe(300);
  });
});

describe('streak', () => {
  it('is zero with no moments', () => {
    expect(streak([])).toBe(0);
  });

  it('counts consecutive days ending today', () => {
    const now = Date.now();
    const moments = [
      moment(100, now),
      moment(100, now - DAY_MS),
      moment(100, now - 2 * DAY_MS),
    ];
    expect(streak(moments, now)).toBe(3);
  });

  it('survives when the last log was yesterday', () => {
    const now = Date.now();
    const moments = [moment(100, now - DAY_MS), moment(100, now - 2 * DAY_MS)];
    expect(streak(moments, now)).toBe(2);
  });

  it('breaks after a missed day', () => {
    const now = Date.now();
    const moments = [moment(100, now - 2 * DAY_MS)];
    expect(streak(moments, now)).toBe(0);
  });
});

describe('biggest moments', () => {
  const now = Date.now();
  const moments = [
    moment(500, now),
    moment(2000, now),
    moment(-300, now),
    moment(-1500, now),
  ];

  it('finds the biggest W', () => {
    expect(biggestW(moments)?.points).toBe(2000);
  });

  it('finds the biggest L', () => {
    expect(biggestL(moments)?.points).toBe(-1500);
  });

  it('returns null when there are no qualifying moments', () => {
    expect(biggestW([moment(-1, now)])).toBeNull();
    expect(biggestL([moment(1, now)])).toBeNull();
  });
});
