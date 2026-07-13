import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Animated, ScrollView, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {AuraOrb} from '../components/AuraOrb';
import {BigButton} from '../components/BigButton';
import {GlassCard} from '../components/GlassCard';
import {fortunes} from '../data/presets';
import {
  formatPoints,
  formatTotal,
  nextTierGap,
  streak,
  tierFor,
  todaysAura,
  totalAura,
} from '../logic/aura';
import {useStore} from '../state/store';
import {palette, spacing, type} from '../theme';
import type {RootStackParamList} from '../navigation/types';

/** Animated count-up so the number feels alive when it changes. */
function useCountUp(target: number): string {
  const anim = useRef(new Animated.Value(target)).current;
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    const id = anim.addListener(({value}) => setDisplay(Math.round(value)));
    Animated.timing(anim, {
      toValue: target,
      duration: 700,
      useNativeDriver: false,
    }).start();
    return () => anim.removeListener(id);
  }, [target, anim]);

  return formatTotal(display);
}

export function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {profile, moments} = useStore();

  const total = totalAura(moments);
  const tier = tierFor(total);
  const today = todaysAura(moments);
  const days = streak(moments);
  const next = nextTierGap(total);
  const displayTotal = useCountUp(total);

  const fortune = useMemo(() => {
    const dayIndex = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
    return fortunes[dayIndex % fortunes.length];
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.hello}>
            {profile ? `yo, ${profile.name}` : 'yo'}
          </Text>
          <Text style={styles.streak}>
            {days > 0 ? `🔥 ${days} day streak` : '🕸️ no streak yet'}
          </Text>
        </View>

        <View style={styles.orbWrap}>
          <AuraOrb tierKey={tier.key} />
          <Text style={styles.total}>{displayTotal}</Text>
          <Text style={styles.totalLabel}>AURA</Text>
          <Text style={styles.tier}>
            {tier.emoji} {tier.title}
          </Text>
        </View>

        <GlassCard style={styles.todayCard}>
          <View style={styles.todayRow}>
            <View>
              <Text style={styles.todayLabel}>TODAY</Text>
              <Text
                style={[
                  styles.todayValue,
                  {
                    color:
                      today > 0
                        ? palette.positive
                        : today < 0
                        ? palette.negative
                        : palette.textDim,
                  },
                ]}>
                {today === 0 ? '±0' : formatPoints(today)}
              </Text>
            </View>
            {next && (
              <View style={styles.nextTier}>
                <Text style={styles.todayLabel}>NEXT TIER</Text>
                <Text style={styles.nextTierValue}>
                  {formatTotal(next.gap)} to {next.tier.emoji}{' '}
                  {next.tier.title}
                </Text>
              </View>
            )}
          </View>
        </GlassCard>

        <GlassCard style={styles.fortuneCard}>
          <Text style={styles.fortuneLabel}>TODAY’S AURA FORECAST</Text>
          <Text style={styles.fortune}>“{fortune}”</Text>
        </GlassCard>

        <BigButton
          label="+ log a moment"
          onPress={() => navigation.navigate('LogMoment')}
          style={styles.logButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hello: {...type.heading, color: palette.text},
  streak: {...type.bold, color: palette.textDim},
  orbWrap: {alignItems: 'center', marginTop: spacing.md},
  total: {
    ...type.hero,
    color: palette.text,
    marginTop: -spacing.lg,
    fontVariant: ['tabular-nums'],
  },
  totalLabel: {...type.micro, color: palette.textDim, marginTop: -6},
  tier: {...type.heading, color: palette.text, marginTop: spacing.sm},
  todayCard: {marginTop: spacing.lg},
  todayRow: {flexDirection: 'row', justifyContent: 'space-between'},
  todayLabel: {...type.micro, color: palette.textDim},
  todayValue: {
    ...type.title,
    marginTop: spacing.xs,
    fontVariant: ['tabular-nums'],
  },
  nextTier: {alignItems: 'flex-end', flexShrink: 1, marginLeft: spacing.md},
  nextTierValue: {
    ...type.bold,
    color: palette.text,
    marginTop: spacing.xs,
    textAlign: 'right',
  },
  fortuneCard: {marginTop: spacing.md},
  fortuneLabel: {...type.micro, color: palette.textDim},
  fortune: {
    ...type.body,
    color: palette.text,
    marginTop: spacing.xs,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  logButton: {marginTop: spacing.lg},
});
