import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {
  TEAL,
  TEAL_FAINT,
  BORDER_TEAL,
  TEXT_SECONDARY,
  TEXT_PRIMARY,
} from '../constants/colors';

type Props = { message: string };

export default function EnergyTicker({ message }: Props) {
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  useEffect(() => {
    opacity.value = 0;
    opacity.value = withTiming(1, { duration: 400 });
  }, [message, opacity]);

  return (
    <View style={styles.container}>
      <View style={styles.dot} />
      <Animated.View style={[styles.textWrapper, animatedStyle]}>
        <Text style={styles.label}>Live</Text>
        <Text style={styles.message}>{message}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: TEAL_FAINT,
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: TEAL,
    marginRight: 10,
  },
  textWrapper: { flex: 1 },
  label: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: TEXT_SECONDARY,
    marginBottom: 2,
  },
  message: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: TEXT_PRIMARY,
  },
});
