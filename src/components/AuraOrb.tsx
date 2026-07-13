import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {auraGradients} from '../theme';

type Props = {
  tierKey: string;
  size?: number;
};

/**
 * The centerpiece: a breathing gradient orb whose colors shift with your
 * aura tier. Pure core-Animated — no extra native deps.
 */
export function AuraOrb({tierKey, size = 240}: Props) {
  const pulse = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const breathe = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    const rotate = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 14000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    breathe.start();
    rotate.start();
    return () => {
      breathe.stop();
      rotate.stop();
    };
  }, [pulse, spin]);

  const colors = auraGradients[tierKey] ?? auraGradients.npc;
  const scale = pulse.interpolate({inputRange: [0, 1], outputRange: [1, 1.06]});
  const glowOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.75],
  });
  const rotation = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={[styles.wrap, {width: size * 1.3, height: size * 1.3}]}>
      <Animated.View
        style={[
          styles.glow,
          {
            width: size * 1.25,
            height: size * 1.25,
            borderRadius: (size * 1.25) / 2,
            backgroundColor: colors[1],
            opacity: glowOpacity,
            transform: [{scale}],
          },
        ]}
      />
      <Animated.View style={{transform: [{scale}, {rotate: rotation}]}}>
        <LinearGradient
          colors={colors}
          start={{x: 0.1, y: 0.1}}
          end={{x: 0.9, y: 0.9}}
          style={{width: size, height: size, borderRadius: size / 2}}>
          <View
            style={[
              styles.highlight,
              {
                width: size * 0.45,
                height: size * 0.45,
                borderRadius: (size * 0.45) / 2,
                top: size * 0.12,
                left: size * 0.15,
              },
            ]}
          />
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
  },
  highlight: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
});
