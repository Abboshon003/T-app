# 🔮 AURA — farm your W's, log your L's

**The aura points tracker.** Gained +1,000 aura for catching your phone mid-air?
Lost −2,000 for calling the teacher "mom"? Now it's on the record.

Aura turns the biggest meme in Gen Z internet culture — **aura points** — into a
daily habit loop with a built-in viral engine: every user generates gorgeous,
9:16-friendly **flex cards** designed to be posted straight into TikToks and
IG stories. Every share is an ad.

## Why this can blow up

- **The meme is the product.** "aura points" / "+1000 aura" is already a
  massive organic content format on TikTok. This app gives that format a
  scoreboard.
- **Shareable by design.** The Flex tab renders a branded gradient report card
  (score, tier, streak, biggest W, biggest L) and opens the native share sheet
  with one tap.
- **Habit loop.** Daily streaks 🔥, a breathing aura orb that changes color as
  you rank up, and tier titles people will want to screenshot
  (`NPC Energy` → `Main Character` → `Final Boss`).
- **Zero-friction MVP.** Local-first (AsyncStorage), no accounts, no backend —
  install and start farming aura in 20 seconds.

## The app

| Screen | What it does |
| --- | --- |
| **Onboarding** | Pick a name + starter vibe (Delulu Dreamer 🦄, Silent Sigma 🐺, Chaos Goblin 😈…), claim your 1,000 starter aura |
| **Aura (home)** | Animated aura orb, live score count-up, today's net aura, streak, next-tier progress, daily "aura forecast" |
| **Log a moment** | One-tap meme presets ("Waved back… it wasn't for you" −800) or write your own lore with custom amounts |
| **Receipts** | Full history, Hall of Fame / Hall of Shame, long-press to erase a moment from the lore |
| **Flex** | The viral engine — branded share card + native share sheet |

### Aura tiers

| Total aura | Title |
| --- | --- |
| < 0 | 💀 Aura Debt |
| 0 – 999 | 🤖 NPC Energy |
| 1,000 – 2,999 | 🚶 Background Character |
| 3,000 – 5,999 | 🗡️ Side Quest Hero |
| 6,000 – 9,999 | 🎬 Main Character |
| 10,000 – 19,999 | 🌾 Aura Farmer |
| 20,000+ | 👑 Final Boss |

## Tech

**Bare React Native 0.86 + TypeScript** — no Expo, so the native projects
(`android/`, `ios/`) are fully owned and the app can scale to any native
module, custom build config, or CI pipeline.

- `@react-navigation` (native-stack + bottom tabs) on `react-native-screens`
- React Context + reducer for state, persisted with AsyncStorage (local-first)
- `react-native-linear-gradient` for the aura aesthetic
- `react-native-view-shot` + `react-native-share` for the flex-card pipeline
- Core `Animated` only — no heavy animation deps
- Pure, unit-tested game logic in `src/logic/aura.ts` (Jest)

```
src/
  components/   AuraOrb, GlassCard, BigButton, MomentRow
  data/         meme presets, archetypes, daily fortunes
  logic/        aura math: totals, tiers, streaks, formatting (unit tested)
  navigation/   stack + tabs
  screens/      Onboarding, Home, LogMoment, Receipts, Flex
  state/        StoreProvider (Context + reducer + AsyncStorage)
  theme.ts      design tokens: palette, tier gradients, spacing, type
```

## Run it

Prereqs: [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment) (Android Studio and/or Xcode).

```sh
npm install

# iOS only, first time:
cd ios && bundle install && bundle exec pod install && cd ..

npm start          # Metro
npm run android    # or: npm run ios
```

Checks:

```sh
npm test           # Jest unit tests
npm run lint       # ESLint
npm run tsc        # TypeScript
```

## Roadmap (post-MVP)

- **Aura duels** — challenge a friend, 24h W/L battle, shared result card
- **Leaderboards** — school / city / global (needs backend)
- **Widgets** — home-screen aura orb (WidgetKit / Glance)
- **Aura seasons** — monthly resets with archival "season cards" to share
- **Sound + haptics** — satisfying "+1000" chime on big W's
