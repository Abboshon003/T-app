export type Moment = {
  id: string;
  label: string;
  emoji: string;
  points: number;
  /** Unix ms timestamp of when it happened. */
  ts: number;
};

export type Archetype = {
  id: string;
  label: string;
  emoji: string;
  tagline: string;
};

export type Profile = {
  name: string;
  archetypeId: string;
  /** Unix ms timestamp of account creation. */
  createdAt: number;
};

export type AuraTier = {
  /** Key into auraGradients. */
  key: string;
  title: string;
  emoji: string;
  /** Minimum total aura (inclusive) for this tier. */
  min: number;
};

export type Preset = {
  label: string;
  emoji: string;
  points: number;
};
