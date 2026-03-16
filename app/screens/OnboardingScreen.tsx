import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  BG_DEEP,
  TEAL,
  TEAL_FAINT,
  BORDER_TEAL,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
} from '../constants/colors';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

function StepCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        <Text style={styles.iconText}>{icon}</Text>
      </View>
      <View style={styles.cardTextBlock}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
    </View>
  );
}

export default function OnboardingScreen({ navigation }: Props) {
  const enter = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    navigation.replace('Tabs', { screen: 'Map' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.logo}>The Serendell Synapse</Text>
        <Text style={styles.subtitle}>POWERING HERITAGE</Text>

        <View style={styles.cards}>
          <StepCard
            icon="⚡"
            title="Invisible Power"
            description="Induction coils buried under stone paths. No cables. No clutter. Zero visual impact."
          />
          <StepCard
            icon="👣"
            title="Human Footprint"
            description="Every tourist who walks Serendell literally helps power the village water supply."
          />
          <StepCard
            icon="⛵"
            title="The Quiet Glide"
            description="Traditional wooden boats, silent electric motors. Heritage preserved. Nature protected."
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={enter}>
          <Text style={styles.buttonText}>Enter the Synapse →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG_DEEP },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingVertical: 32 },
  logo: {
    fontFamily: 'Cinzel_600SemiBold',
    fontSize: 24,
    color: TEAL,
    marginBottom: 6,
  },
  subtitle: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    letterSpacing: 4,
    color: TEAL,
    opacity: 0.7,
    marginBottom: 28,
  },
  cards: { rowGap: 14, marginBottom: 40 },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: TEAL_FAINT,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: TEAL,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconText: { fontSize: 16 },
  cardTextBlock: { flex: 1 },
  cardTitle: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 15,
    color: TEXT_PRIMARY,
    marginBottom: 4,
  },
  cardDescription: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    lineHeight: 18,
    color: TEXT_SECONDARY,
  },
  button: {
    marginTop: 12,
    alignSelf: 'flex-start',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 50,
    backgroundColor: TEAL,
  },
  buttonText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 15,
    color: '#020806',
  },
});
