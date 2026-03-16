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
import { useNavigation } from '@react-navigation/native';
import {
  BG_DEEP,
  TEAL,
  TEAL_FAINT,
  BG_SURFACE,
  BORDER_TEAL,
  BORDER_WHITE,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
} from '../constants/colors';

function StatBlock({ top, bottom }: { top: string; bottom: string }) {
  return (
    <View style={styles.statBlock}>
      <Text style={styles.statTop}>{top}</Text>
      <Text style={styles.statBottom}>{bottom}</Text>
    </View>
  );
}

function RevenueRow({
  icon,
  title,
  description,
  frequency,
}: {
  icon: string;
  title: string;
  description: string;
  frequency: string;
}) {
  return (
    <View style={styles.streamRow}>
      <Text style={styles.streamIcon}>{icon}</Text>
      <View style={styles.streamTextBlock}>
        <Text style={styles.streamTitle}>{title}</Text>
        <Text style={styles.streamDescription}>{description}</Text>
      </View>
      <View style={styles.frequencyPill}>
        <Text style={styles.frequencyText}>{frequency}</Text>
      </View>
    </View>
  );
}

function PhaseCard({
  number,
  title,
  year,
  bullets,
}: {
  number: string;
  title: string;
  year: string;
  bullets: string;
}) {
  return (
    <View style={styles.phaseCard}>
      <View style={styles.phaseCircle}>
        <Text style={styles.phaseNumber}>{number}</Text>
      </View>
      <Text style={styles.phaseTitle}>{title}</Text>
      <Text style={styles.phaseYear}>{year}</Text>
      <Text style={styles.phaseBullets}>{bullets}</Text>
    </View>
  );
}

export default function BusinessScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backCircle}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Business Model</Text>
          <View style={{ width: 32 }} />
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroLine}>
            "Shell doesn't install chargers in Serendell."
          </Text>
          <Text style={styles.heroLineTeal}>
            "Shell becomes Serendell's nervous system."
          </Text>
        </View>

        <View style={styles.statsGrid}>
          <StatBlock top="$0" bottom="Upfront cost to captains" />
          <StatBlock top="Daily" bottom="Recurring revenue" />
          <StatBlock top="Zero" bottom="Diesel costs for fleet" />
        </View>

        <Text style={styles.sectionLabel}>REVENUE STREAMS</Text>

        <View style={styles.streamList}>
          <RevenueRow
            icon="🔌"
            title="Motor Lease Fees"
            description="Per-vessel daily charge to all converted boats & buses"
            frequency="Daily"
          />
          <RevenueRow
            icon="⚡"
            title="Energy-as-a-Service"
            description="Monthly subscription for Synapse Pavilion grid access"
            frequency="Monthly"
          />
          <RevenueRow
            icon="📊"
            title="ESG Data Licensing"
            description="Carbon offset & sustainability metrics to Shell HQ"
            frequency="Quarterly"
          />
          <RevenueRow
            icon="🏛"
            title="Heritage Tourism Premium"
            description="Quieter village = higher spend = Shell brand equity"
            frequency="Ongoing"
          />
        </View>

        <Text style={styles.sectionLabel}>ROLLOUT PHASES</Text>

        <View style={styles.phaseRow}>
          <PhaseCard
            number="1"
            title="Foundation"
            year="Year 1"
            bullets="2 Pavilions · Pavegen tiles · 4 boats · App launch"
          />
          <PhaseCard
            number="2"
            title="Scale"
            year="Year 2"
            bullets="Induction pilot · Full fleet · ESG report"
          />
          <PhaseCard
            number="3"
            title="Legacy"
            year="Year 3+"
            bullets="Full road network · 5 new towns"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG_DEEP },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingVertical: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  backCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: BORDER_WHITE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 18, color: TEXT_PRIMARY },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: 'DMSans_500Medium',
    fontSize: 16,
    color: TEXT_PRIMARY,
  },
  hero: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: TEAL_FAINT,
    marginBottom: 20,
    alignItems: 'center',
  },
  heroLine: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: 6,
  },
  heroLineTeal: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: TEAL,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    columnGap: 8,
    marginBottom: 20,
  },
  statBlock: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: TEAL_FAINT,
    alignItems: 'center',
  },
  statTop: {
    fontFamily: 'Cinzel_600SemiBold',
    fontSize: 20,
    color: TEXT_PRIMARY,
    marginBottom: 4,
  },
  statBottom: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: TEXT_SECONDARY,
    textAlign: 'center',
  },
  sectionLabel: {
    marginTop: 4,
    marginBottom: 8,
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: TEXT_SECONDARY,
    letterSpacing: 2,
  },
  streamList: { rowGap: 10, marginBottom: 20 },
  streamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: BORDER_WHITE,
    backgroundColor: BG_SURFACE,
  },
  streamIcon: { fontSize: 20, marginRight: 10 },
  streamTextBlock: { flex: 1 },
  streamTitle: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: TEXT_PRIMARY,
    marginBottom: 2,
  },
  streamDescription: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: TEXT_SECONDARY,
  },
  frequencyPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: TEAL_FAINT,
  },
  frequencyText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: TEAL,
  },
  phaseRow: {
    flexDirection: 'row',
    columnGap: 8,
    marginBottom: 32,
  },
  phaseCard: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: BG_SURFACE,
    alignItems: 'center',
  },
  phaseCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: TEAL_FAINT,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  phaseNumber: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: TEAL,
  },
  phaseTitle: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: TEXT_PRIMARY,
  },
  phaseYear: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: TEXT_SECONDARY,
    marginBottom: 4,
  },
  phaseBullets: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: TEXT_SECONDARY,
    textAlign: 'center',
  },
});
