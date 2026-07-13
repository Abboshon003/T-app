import React from 'react';
import {Alert, FlatList, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {GlassCard} from '../components/GlassCard';
import {MomentRow} from '../components/MomentRow';
import {biggestL, biggestW, formatPoints, streak} from '../logic/aura';
import {useStore} from '../state/store';
import {palette, spacing, type} from '../theme';
import type {Moment} from '../types';

export function ReceiptsScreen() {
  const {moments, deleteMoment} = useStore();

  const w = biggestW(moments);
  const l = biggestL(moments);
  const days = streak(moments);

  const confirmDelete = (moment: Moment) => {
    Alert.alert(
      'delete this moment?',
      `“${moment.label}” (${formatPoints(moment.points)}) will be erased from the lore.`,
      [
        {text: 'keep it', style: 'cancel'},
        {
          text: 'erase',
          style: 'destructive',
          onPress: () => deleteMoment(moment.id),
        },
      ],
    );
  };

  const header = (
    <View>
      <Text style={styles.title}>the receipts</Text>
      <View style={styles.statsRow}>
        <GlassCard style={styles.stat}>
          <Text style={styles.statLabel}>STREAK</Text>
          <Text style={styles.statValue}>🔥 {days}</Text>
        </GlassCard>
        <GlassCard style={styles.stat}>
          <Text style={styles.statLabel}>MOMENTS</Text>
          <Text style={styles.statValue}>📼 {moments.length}</Text>
        </GlassCard>
      </View>
      {w && (
        <GlassCard style={styles.highlight}>
          <Text style={styles.statLabel}>HALL OF FAME</Text>
          <Text style={styles.highlightText}>
            {w.emoji} {w.label}{' '}
            <Text style={{color: palette.positive}}>{formatPoints(w.points)}</Text>
          </Text>
        </GlassCard>
      )}
      {l && (
        <GlassCard style={styles.highlight}>
          <Text style={styles.statLabel}>HALL OF SHAME</Text>
          <Text style={styles.highlightText}>
            {l.emoji} {l.label}{' '}
            <Text style={{color: palette.negative}}>{formatPoints(l.points)}</Text>
          </Text>
        </GlassCard>
      )}
      {moments.length > 0 && (
        <Text style={styles.listHeading}>full lore (hold to erase)</Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={moments}
        keyExtractor={m => m.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <GlassCard style={styles.empty}>
            <Text style={styles.emptyEmoji}>🫥</Text>
            <Text style={styles.emptyText}>
              no receipts yet. go outside, something will happen.
            </Text>
          </GlassCard>
        }
        renderItem={({item}) => (
          <MomentRow moment={item} onLongPress={() => confirmDelete(item)} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  title: {...type.title, color: palette.text, marginBottom: spacing.md},
  statsRow: {flexDirection: 'row', gap: spacing.sm},
  stat: {flex: 1},
  statLabel: {...type.micro, color: palette.textDim},
  statValue: {...type.heading, color: palette.text, marginTop: spacing.xs},
  highlight: {marginTop: spacing.sm},
  highlightText: {
    ...type.body,
    color: palette.text,
    marginTop: spacing.xs,
    lineHeight: 22,
  },
  listHeading: {
    ...type.micro,
    color: palette.textDim,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  empty: {alignItems: 'center', marginTop: spacing.md},
  emptyEmoji: {fontSize: 40},
  emptyText: {
    ...type.body,
    color: palette.textDim,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
