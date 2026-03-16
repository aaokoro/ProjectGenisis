import React, { useEffect } from 'react';
import { TouchableWithoutFeedback, View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { TEAL } from '../constants/colors';

type Props = {
  value: boolean;
  onToggle: (v: boolean) => void;
};

export default function StoneToggle({ value, onToggle }: Props) {
  const knobX = useSharedValue(value ? 28 : 2);

  useEffect(() => {
    knobX.value = withSpring(value ? 28 : 2, {
      damping: 14,
      stiffness: 160,
    });
  }, [value, knobX]);

  const animatedKnobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: knobX.value }],
  }));

  return (
    <TouchableWithoutFeedback onPress={() => onToggle(!value)}>
      <View style={[styles.track, value ? styles.trackOn : styles.trackOff]}>
        <Animated.View style={[styles.knob, animatedKnobStyle]} />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  track: {
    width: 58,
    height: 30,
    borderRadius: 15,
    padding: 3,
    justifyContent: 'center',
  },
  trackOn: {
    backgroundColor: TEAL,
    shadowColor: TEAL,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 10,
  },
  trackOff: { backgroundColor: '#444' },
  knob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1D1D1D',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
});
