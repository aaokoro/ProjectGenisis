import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Props = { children: React.ReactNode };

export default function WoodPanel({ children }: Props) {
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={['#2C1C0C', '#201408', '#281A0C', '#1C1006']}
        style={styles.gradient}
      >
        <View style={styles.grainOverlay} />
        <View style={styles.content}>{children}</View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 18,
    marginBottom: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(160,100,40,0.3)',
    shadowColor: '#1A0E06',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.9,
    shadowRadius: 20,
    overflow: 'hidden',
  },
  gradient: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  grainOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.25,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  content: { position: 'relative' as const },
});
