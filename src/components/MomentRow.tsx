import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import type {Moment} from '../types';
import {formatPoints} from '../logic/aura';
import {palette, spacing, type} from '../theme';

type Props = {
  moment: Moment;
  onLongPress?: () => void;
};

function timeLabel(ts: number): string {
  const d = new Date(ts);
  const now = new Date();
  const time = d.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit'});
  if (d.toDateString() === now.toDateString()) {
    return time;
  }
  return `${d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'})} · ${time}`;
}

export function MomentRow({moment, onLongPress}: Props) {
  const gained = moment.points > 0;
  return (
    <Pressable onLongPress={onLongPress} style={styles.row}>
      <Text style={styles.emoji}>{moment.emoji}</Text>
      <View style={styles.middle}>
        <Text style={styles.label} numberOfLines={2}>
          {moment.label}
        </Text>
        <Text style={styles.time}>{timeLabel(moment.ts)}</Text>
      </View>
      <Text style={[styles.points, {color: gained ? palette.positive : palette.negative}]}>
        {formatPoints(moment.points)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    gap: spacing.md,
  },
  emoji: {fontSize: 26},
  middle: {flex: 1},
  label: {...type.body, color: palette.text},
  time: {...type.caption, color: palette.textFaint, marginTop: 2},
  points: {...type.bold, fontVariant: ['tabular-nums']},
});
