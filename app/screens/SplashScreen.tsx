import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TEAL, TEAL_DIM, TEAL_GLOW, TEXT_PRIMARY } from '../constants/colors';
import SynapseNetwork from '../components/SynapseNetwork';
import { RootStackParamList } from '../navigation/AppNavigator';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  const handlePrimaryPress = useCallback(() => {
    navigation.replace('Onboarding');
  }, [navigation]);

  const goCommunity = useCallback(() => {
    navigation.replace('Tabs', { screen: 'Community' });
  }, [navigation]);

  const goFleet = useCallback(() => {
    navigation.replace('Tabs', { screen: 'Retrofit' });
  }, [navigation]);

  const goMap = useCallback(() => {
    navigation.replace('Tabs', { screen: 'Map' });
  }, [navigation]);

  return (
    <LinearGradient colors={['#0C2A1E', '#040D08']} style={styles.container}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.centerBlock}>
          <Text style={styles.title}>
            The Serendell{'\n'}Synapse
          </Text>
          <Text style={styles.subtitle}>POWERING HERITAGE</Text>
        </View>

        <View style={styles.networkWrapper}>
          <SynapseNetwork />
        </View>

        <View style={styles.iconRow}>
          <TouchableOpacity style={styles.iconButton} onPress={goCommunity}>
            <Text style={styles.iconText}>🏠</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.iconButton, styles.iconHighlight]}
            onPress={goMap}
          >
            <Text style={[styles.iconText, styles.iconCenter]}>⚡</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={goFleet}>
            <Text style={styles.iconText}>🌳</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.ctaButton} onPress={handlePrimaryPress}>
          <Text style={styles.ctaText}>Explore the Synapse →</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: {
    flex: 1,
    alignItems: 'center',
  },
  centerBlock: {
    position: 'absolute',
    top: '38%',
    width: width * 0.8,
    alignItems: 'center',
    alignSelf: 'center',
  },
  title: {
    fontFamily: 'Cinzel_600SemiBold',
    fontSize: 36,
    textAlign: 'center',
    color: TEXT_PRIMARY,
    textShadowColor: TEAL_GLOW,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
  },
  subtitle: {
    marginTop: 10,
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    letterSpacing: 4,
    color: TEAL_DIM,
  },
  networkWrapper: {
    position: 'absolute',
    bottom: 0,
    width,
    height: '60%',
  },
  iconRow: {
    position: 'absolute',
    bottom: '22%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    columnGap: 40,
  },
  iconButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 0.5,
    borderColor: TEAL_GLOW,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconHighlight: {
    borderColor: TEAL,
    borderWidth: 1,
    shadowColor: TEAL,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 18,
  },
  iconText: { fontSize: 22 },
  iconCenter: { transform: [{ scale: 1.15 }] },
  ctaButton: {
    position: 'absolute',
    bottom: 56,
    paddingHorizontal: 44,
    paddingVertical: 14,
    borderRadius: 50,
    backgroundColor: TEAL,
    shadowColor: TEAL,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 24,
  },
  ctaText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 15,
    color: '#020806',
  },
});
