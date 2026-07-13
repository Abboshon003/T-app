/**
 * Aura design system — dark, glowy, unapologetically Gen Z.
 * Everything glows. Everything is rounded. Nothing is beige.
 */

export const palette = {
  bg: '#0A0A12',
  bgElevated: '#12121E',
  card: 'rgba(255,255,255,0.06)',
  cardBorder: 'rgba(255,255,255,0.10)',
  text: '#F4F2FF',
  textDim: 'rgba(244,242,255,0.55)',
  textFaint: 'rgba(244,242,255,0.32)',
  positive: '#4AF0B0',
  negative: '#FF5C8A',
  accent: '#A78BFA',
};

/** Gradient stops for each aura tier, from rock-bottom to god-tier. */
export const auraGradients: Record<string, string[]> = {
  cursed: ['#3B0D2E', '#6B1839', '#B3123E'],
  npc: ['#2B2B3A', '#4A4A63', '#6E6E8C'],
  background: ['#1E3A5F', '#2E6FA3', '#54B8D6'],
  sidequest: ['#14532D', '#16A34A', '#86EFAC'],
  mainCharacter: ['#4C1D95', '#7C3AED', '#C084FC'],
  farmer: ['#7C2D12', '#EA580C', '#FBBF24'],
  finalBoss: ['#831843', '#DB2777', '#F0ABFC'],
};

export const shareCardGradient = ['#12071F', '#31126B', '#7C3AED', '#DB2777'];

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 12,
  md: 20,
  lg: 28,
  pill: 999,
} as const;

export const type = {
  hero: {fontSize: 64, fontWeight: '900' as const, letterSpacing: -2},
  title: {fontSize: 32, fontWeight: '900' as const, letterSpacing: -1},
  heading: {fontSize: 22, fontWeight: '800' as const, letterSpacing: -0.5},
  body: {fontSize: 16, fontWeight: '500' as const},
  bold: {fontSize: 16, fontWeight: '800' as const},
  caption: {fontSize: 13, fontWeight: '600' as const},
  micro: {fontSize: 11, fontWeight: '700' as const, letterSpacing: 1.2},
};
