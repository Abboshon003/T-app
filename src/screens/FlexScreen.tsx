import React, {useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import ViewShot from 'react-native-view-shot';
import Share from 'react-native-share';
import {BigButton} from '../components/BigButton';
import {archetypes} from '../data/presets';
import {
  biggestL,
  biggestW,
  formatPoints,
  formatTotal,
  streak,
  tierFor,
  totalAura,
} from '../logic/aura';
import {useStore} from '../state/store';
import {palette, shareCardGradient, spacing, type} from '../theme';

/**
 * The viral engine: a 9:16-friendly card built to be shared straight to
 * TikTok / IG stories, or screenshotted. Every card carries the app
 * name — every share is an ad.
 */
export function FlexScreen() {
  const {profile, moments} = useStore();
  const shotRef = useRef<ViewShot>(null);
  const [sharing, setSharing] = useState(false);

  const total = totalAura(moments);
  const tier = tierFor(total);
  const w = biggestW(moments);
  const l = biggestL(moments);
  const days = streak(moments);
  const archetype = archetypes.find(a => a.id === profile?.archetypeId);

  const dateLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });

  const onShare = async () => {
    try {
      setSharing(true);
      const uri = await shotRef.current?.capture?.();
      if (!uri) {
        return;
      }
      await Share.open({
        url: uri.startsWith('file://') ? uri : `file://${uri}`,
        type: 'image/png',
        failOnCancel: false,
      });
    } catch {
      // user backed out of the share sheet — not an error worth surfacing
    } finally {
      setSharing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>flex it</Text>
        <Text style={styles.sub}>
          your aura report card. post it. let them cope.
        </Text>

        <ViewShot
          ref={shotRef}
          options={{format: 'png', quality: 1}}
          style={styles.shot}>
          <LinearGradient
            colors={shareCardGradient}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1.2}}
            style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardBrand}>AURA</Text>
              <Text style={styles.cardDate}>{dateLabel}</Text>
            </View>

            <Text style={styles.cardName}>
              {profile?.name ?? 'someone'}{' '}
              {archetype ? archetype.emoji : '✨'}
            </Text>
            <Text style={styles.cardArchetype}>
              {archetype ? archetype.label.toLowerCase() : 'unlabeled vibe'}
            </Text>

            <View style={styles.cardScoreBlock}>
              <Text style={styles.cardScore}>{formatTotal(total)}</Text>
              <Text style={styles.cardScoreLabel}>AURA POINTS</Text>
              <Text style={styles.cardTier}>
                {tier.emoji} {tier.title.toUpperCase()}
              </Text>
            </View>

            <View style={styles.cardStats}>
              <View style={styles.cardStatRow}>
                <Text style={styles.cardStatKey}>🔥 streak</Text>
                <Text style={styles.cardStatVal}>{days} days</Text>
              </View>
              {w && (
                <View style={styles.cardStatRow}>
                  <Text style={styles.cardStatKey} numberOfLines={1}>
                    😤 biggest W
                  </Text>
                  <Text style={styles.cardStatVal}>
                    {formatPoints(w.points)}
                  </Text>
                </View>
              )}
              {l && (
                <View style={styles.cardStatRow}>
                  <Text style={styles.cardStatKey} numberOfLines={1}>
                    💀 biggest L
                  </Text>
                  <Text style={styles.cardStatVal}>
                    {formatPoints(l.points)}
                  </Text>
                </View>
              )}
            </View>

            <Text style={styles.cardFooter}>what’s YOUR aura? · aura app</Text>
          </LinearGradient>
        </ViewShot>

        <BigButton
          label={sharing ? 'summoning share sheet…' : 'share the flex 🚀'}
          onPress={onShare}
          disabled={sharing}
          style={styles.shareButton}
        />
        <Text style={styles.hint}>
          tip: post it as a story or drop it mid-tiktok. instant lore.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  title: {...type.title, color: palette.text},
  sub: {...type.body, color: palette.textDim, marginTop: spacing.xs},
  shot: {marginTop: spacing.lg, borderRadius: 28, overflow: 'hidden'},
  card: {
    borderRadius: 28,
    padding: spacing.lg,
    aspectRatio: 4 / 5,
    justifyContent: 'space-between',
  },
  cardHeader: {flexDirection: 'row', justifyContent: 'space-between'},
  cardBrand: {...type.micro, color: 'rgba(255,255,255,0.85)', letterSpacing: 4},
  cardDate: {...type.micro, color: 'rgba(255,255,255,0.6)'},
  cardName: {...type.title, color: '#FFFFFF', marginTop: spacing.sm},
  cardArchetype: {...type.caption, color: 'rgba(255,255,255,0.7)'},
  cardScoreBlock: {alignItems: 'center'},
  cardScore: {
    fontSize: 72,
    fontWeight: '900',
    letterSpacing: -3,
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  cardScoreLabel: {
    ...type.micro,
    color: 'rgba(255,255,255,0.7)',
    marginTop: -4,
  },
  cardTier: {
    ...type.heading,
    color: '#FFFFFF',
    marginTop: spacing.sm,
  },
  cardStats: {gap: spacing.xs},
  cardStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 14,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  cardStatKey: {...type.caption, color: 'rgba(255,255,255,0.85)'},
  cardStatVal: {
    ...type.bold,
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  cardFooter: {
    ...type.micro,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
  },
  shareButton: {marginTop: spacing.lg},
  hint: {
    ...type.caption,
    color: palette.textFaint,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
