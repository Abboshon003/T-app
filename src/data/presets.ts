import type {Archetype, Preset} from '../types';

/** W's — moments that farm aura. */
export const wPresets: Preset[] = [
  {label: 'Caught something falling mid-air', emoji: '🫴', points: 2000},
  {label: 'Perfect comeback, ON time', emoji: '🎯', points: 1500},
  {label: 'Walked past your ex looking immaculate', emoji: '💅', points: 1000},
  {label: 'Aced it with zero studying', emoji: '🧠', points: 750},
  {label: 'Gym before sunrise', emoji: '🏋️', points: 500},
  {label: 'Gave directions with full confidence', emoji: '🧭', points: 400},
  {label: 'Made the group chat actually laugh', emoji: '😭', points: 300},
  {label: 'Paid for a stranger’s coffee', emoji: '☕', points: 250},
  {label: 'Held the door, got the thank-you', emoji: '🚪', points: 150},
  {label: 'Parallel parked first try, people watching', emoji: '🚗', points: 800},
  {label: 'Called the waiter over with one eyebrow', emoji: '🤨', points: 350},
  {label: 'Left the party at your peak', emoji: '🕶️', points: 600},
];

/** L's — moments that drain aura. */
export const lPresets: Preset[] = [
  {label: 'Called the teacher “mom”', emoji: '💀', points: -2000},
  {label: 'Texted the WRONG person', emoji: '📵', points: -1500},
  {label: 'Slipped and everyone saw', emoji: '🧊', points: -1200},
  {label: 'Waved back… it wasn’t for you', emoji: '👋', points: -800},
  {label: 'Left on read by the group chat', emoji: '📪', points: -600},
  {label: 'Tripped in public, played it off badly', emoji: '🩴', points: -500},
  {label: 'Voice cracked mid-flex', emoji: '🎤', points: -400},
  {label: 'Said “you too” to the waiter', emoji: '🍽️', points: -300},
  {label: 'Pushed a pull door with an audience', emoji: '🚪', points: -700},
  {label: 'Laughed at your own joke first (alone)', emoji: '🦗', points: -450},
  {label: 'Airballed the trash-can three-pointer', emoji: '🗑️', points: -550},
  {label: 'Story-replied to the wrong story', emoji: '🫠', points: -900},
];

export const archetypes: Archetype[] = [
  {
    id: 'delulu',
    label: 'Delulu Dreamer',
    emoji: '🦄',
    tagline: 'the delulu is the solulu',
  },
  {
    id: 'sigma',
    label: 'Silent Sigma',
    emoji: '🐺',
    tagline: 'speaks once a week, moves in silence',
  },
  {
    id: 'yapper',
    label: 'Certified Yapper',
    emoji: '🎤',
    tagline: 'the lore never ends',
  },
  {
    id: 'gymrat',
    label: 'Gym Rat',
    emoji: '🏋️',
    tagline: 'we go jim',
  },
  {
    id: 'goblin',
    label: 'Chaos Goblin',
    emoji: '😈',
    tagline: 'a menace, affectionately',
  },
  {
    id: 'romantic',
    label: 'Soft-Launch Romantic',
    emoji: '🌹',
    tagline: 'hand pic on the story by friday',
  },
];

/** Rotating one-liners for the home screen. */
export const fortunes: string[] = [
  'mercury is in retrograde but you’re in your prime',
  'today’s forecast: 100% chance of main character energy',
  'the universe said “sheesh” when you woke up',
  'your villain era is postponed. stay humble.',
  'someone is about to fumble you. gain aura anyway.',
  'NPCs will test you today. do not engage.',
  'you’re him. you’re her. you’re them.',
  'low battery, high aura. we move.',
  'plot armor: ACTIVE',
  'don’t let a 2k-aura person tell you anything today',
  'romanticize taking out the trash. it counts.',
  'your glow-up is loading… 87%',
];
