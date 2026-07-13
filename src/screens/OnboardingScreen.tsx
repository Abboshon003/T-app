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
import {archetypes} from '../data/presets';
import {useStore} from '../state/store';
import {palette, radius, spacing, type} from '../theme';
import {BigButton} from '../components/BigButton';

export function OnboardingScreen() {
  const {setProfile} = useStore();
  const [name, setName] = useState('');
  const [archetypeId, setArchetypeId] = useState<string | null>(null);

  const ready = name.trim().length > 0 && archetypeId !== null;

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.kicker}>WELCOME TO</Text>
          <Text style={styles.logo}>AURA</Text>
          <Text style={styles.sub}>
            farm your W’s. log your L’s.{'\n'}your aura is about to be measurable.
          </Text>

          <Text style={styles.sectionLabel}>WHAT DO WE CALL YOU?</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="your name (or your alias)"
            placeholderTextColor={palette.textFaint}
            style={styles.input}
            maxLength={20}
            autoCorrect={false}
          />

          <Text style={styles.sectionLabel}>PICK YOUR STARTER VIBE</Text>
          <View style={styles.grid}>
            {archetypes.map(a => {
              const selected = a.id === archetypeId;
              return (
                <Pressable
                  key={a.id}
                  onPress={() => setArchetypeId(a.id)}
                  style={[styles.archetype, selected && styles.archetypeSelected]}>
                  <Text style={styles.archetypeEmoji}>{a.emoji}</Text>
                  <Text style={styles.archetypeLabel}>{a.label}</Text>
                  <Text style={styles.archetypeTagline}>{a.tagline}</Text>
                </Pressable>
              );
            })}
          </View>

          <BigButton
            label="claim my 1,000 starter aura ✨"
            disabled={!ready}
            onPress={() => {
              if (!ready || !archetypeId) {
                return;
              }
              setProfile({
                name: name.trim(),
                archetypeId,
                createdAt: Date.now(),
              });
            }}
            style={styles.cta}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: palette.bg},
  flex: {flex: 1},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  kicker: {
    ...type.micro,
    color: palette.textDim,
    marginTop: spacing.xl,
    textAlign: 'center',
  },
  logo: {
    ...type.hero,
    color: palette.text,
    textAlign: 'center',
  },
  sub: {
    ...type.body,
    color: palette.textDim,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 24,
  },
  sectionLabel: {
    ...type.micro,
    color: palette.textDim,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  input: {
    ...type.bold,
    color: palette.text,
    backgroundColor: palette.card,
    borderColor: palette.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  archetype: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: palette.card,
    borderColor: palette.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  archetypeSelected: {
    borderColor: palette.accent,
    backgroundColor: 'rgba(167,139,250,0.15)',
  },
  archetypeEmoji: {fontSize: 30},
  archetypeLabel: {...type.bold, color: palette.text, marginTop: spacing.xs},
  archetypeTagline: {...type.caption, color: palette.textDim, marginTop: 2},
  cta: {marginTop: spacing.xl},
});
