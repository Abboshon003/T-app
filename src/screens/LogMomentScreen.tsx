import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {lPresets, wPresets} from '../data/presets';
import {formatPoints} from '../logic/aura';
import {useStore} from '../state/store';
import {palette, radius, spacing, type} from '../theme';
import {BigButton} from '../components/BigButton';

type Mode = 'W' | 'L';

const CUSTOM_AMOUNTS: Record<Mode, number[]> = {
  W: [100, 250, 500, 1000, 2500],
  L: [-100, -250, -500, -1000, -2500],
};

export function LogMomentScreen() {
  const navigation = useNavigation();
  const {addMoment} = useStore();
  const [mode, setMode] = useState<Mode>('W');
  const [customLabel, setCustomLabel] = useState('');
  const [customAmount, setCustomAmount] = useState<number | null>(null);

  const presets = mode === 'W' ? wPresets : lPresets;
  const accent = mode === 'W' ? palette.positive : palette.negative;

  const logPreset = (label: string, emoji: string, points: number) => {
    addMoment({label, emoji, points});
    navigation.goBack();
  };

  const customReady = customLabel.trim().length > 0 && customAmount !== null;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <Text style={styles.title}>what happened?</Text>
          <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
            <Text style={styles.close}>✕</Text>
          </Pressable>
        </View>

        <View style={styles.toggle}>
          {(['W', 'L'] as Mode[]).map(m => {
            const active = mode === m;
            return (
              <Pressable
                key={m}
                onPress={() => {
                  setMode(m);
                  setCustomAmount(null);
                }}
                style={[
                  styles.toggleButton,
                  active && (m === 'W' ? styles.toggleActiveW : styles.toggleActiveL),
                ]}>
                <Text
                  style={[
                    styles.toggleLabel,
                    active && {
                      color: m === 'W' ? palette.positive : palette.negative,
                    },
                  ]}>
                  {m === 'W' ? 'caught a W 😤' : 'took an L 💀'}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <ScrollView
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled">
          {presets.map(p => (
            <Pressable
              key={p.label}
              onPress={() => logPreset(p.label, p.emoji, p.points)}
              style={({pressed}) => [styles.preset, pressed && styles.pressed]}>
              <Text style={styles.presetEmoji}>{p.emoji}</Text>
              <Text style={styles.presetLabel}>{p.label}</Text>
              <Text style={[styles.presetPoints, {color: accent}]}>
                {formatPoints(p.points)}
              </Text>
            </Pressable>
          ))}

          <Text style={styles.customHeading}>or write your own lore</Text>
          <TextInput
            value={customLabel}
            onChangeText={setCustomLabel}
            placeholder={
              mode === 'W' ? 'e.g. “nailed the presentation”' : 'e.g. “replied “haha” out loud”'
            }
            placeholderTextColor={palette.textFaint}
            style={styles.input}
            maxLength={80}
          />
          <View style={styles.amounts}>
            {CUSTOM_AMOUNTS[mode].map(amount => {
              const selected = customAmount === amount;
              return (
                <Pressable
                  key={amount}
                  onPress={() => setCustomAmount(amount)}
                  style={[
                    styles.amountChip,
                    selected && {borderColor: accent, backgroundColor: palette.card},
                  ]}>
                  <Text
                    style={[styles.amountLabel, selected && {color: accent}]}>
                    {formatPoints(amount)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <BigButton
            label={mode === 'W' ? 'claim the aura ✨' : 'accept the L 🕯️'}
            disabled={!customReady}
            onPress={() => {
              if (!customReady || customAmount === null) {
                return;
              }
              logPreset(
                customLabel.trim(),
                mode === 'W' ? '✨' : '🕯️',
                customAmount,
              );
            }}
            style={styles.cta}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: palette.bgElevated},
  flex: {flex: 1},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  title: {...type.title, color: palette.text},
  close: {fontSize: 22, color: palette.textDim, fontWeight: '700'},
  toggle: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  toggleButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: palette.cardBorder,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm + 4,
    alignItems: 'center',
  },
  toggleActiveW: {
    backgroundColor: 'rgba(74,240,176,0.15)',
    borderColor: palette.positive,
  },
  toggleActiveL: {
    backgroundColor: 'rgba(255,92,138,0.15)',
    borderColor: palette.negative,
  },
  toggleLabel: {...type.bold, color: palette.textDim},
  list: {padding: spacing.lg, paddingBottom: spacing.xxl},
  preset: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: palette.card,
    borderColor: palette.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  pressed: {opacity: 0.7, transform: [{scale: 0.99}]},
  presetEmoji: {fontSize: 24},
  presetLabel: {...type.body, color: palette.text, flex: 1},
  presetPoints: {...type.bold, fontVariant: ['tabular-nums']},
  customHeading: {
    ...type.heading,
    color: palette.text,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  input: {
    ...type.body,
    color: palette.text,
    backgroundColor: palette.card,
    borderColor: palette.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  amounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  amountChip: {
    borderWidth: 1,
    borderColor: palette.cardBorder,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  amountLabel: {...type.bold, color: palette.textDim},
  cta: {marginTop: spacing.lg},
});
