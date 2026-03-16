import React from 'react';
import { View, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { BG_DEEP, BORDER_TEAL } from '../constants/colors';

type Props = {
  onDismiss: () => void;
  children: React.ReactNode;
};

export default function TooltipOverlay({ onDismiss, children }: Props) {
  return (
    <View style={styles.overlay}>
      <TouchableWithoutFeedback onPress={onDismiss}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  card: {
    maxWidth: '84%',
    padding: 16,
    borderRadius: 16,
    borderWidth: 0.8,
    borderColor: BORDER_TEAL,
    backgroundColor: BG_DEEP,
  },
});
