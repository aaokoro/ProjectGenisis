import React, { useEffect, useState } from 'react';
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
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {
  BG_DEEP,
  BG_SURFACE,
  TEAL,
  TEAL_FAINT,
  BORDER_TEAL,
  BORDER_WHITE,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
  AMBER_TEXT,
  AMBER_SUB,
  TEXT_MUTED,
} from '../constants/colors';
import FleetBoat from '../components/FleetBoat';
import WoodPanel from '../components/WoodPanel';
import StoneToggle from '../components/StoneToggle';
import TooltipOverlay from '../components/TooltipOverlay';
import { fleetPresets } from '../constants/fleetData';

type FleetKey = keyof typeof fleetPresets;

function FleetChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected ? styles.chipSelected : styles.chipUnselected]}
      onPress={onPress}
    >
      <Text style={selected ? styles.chipTextSelected : styles.chipText}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function BatteryBar({ percentage }: { percentage: number }) {
  const color =
    percentage > 70 ? '#00E8A8' : percentage >= 40 ? '#FFD76A' : '#FF6A6A';
  return (
    <View style={styles.batteryContainer}>
      <View style={styles.batteryLabelRow}>
        <Text style={styles.batteryLabel}>BATTERY</Text>
        <Text style={styles.batteryPercent}>{percentage}%</Text>
      </View>
      <View style={styles.batteryTrack}>
        <View
          style={[
            styles.batteryFill,
            { width: `${percentage}%`, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
}

export default function RetrofitScreen() {
  const navigation = useNavigation();
  const [fleet, setFleet] = useState<FleetKey>('quiet1');
  const [active, setActive] = useState(true);
  const [boatTooltip, setBoatTooltip] = useState(false);

  const floatValue = useSharedValue(0);
  const shimmerScale = useSharedValue(0.8);

  useEffect(() => {
    floatValue.value = withRepeat(
      withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );
    shimmerScale.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );
  }, [floatValue, shimmerScale]);

  const lakeStyle = useAnimatedStyle(() => {
    const t = shimmerScale.value;
    return {
      transform: [{ scaleX: 0.8 + (t - 0.8) * 0.2 }],
      opacity: 0.4 + (t - 0.8) * 3,
    };
  });

  const boatFloatStyle = useAnimatedStyle(() => {
    const v = floatValue.value;
    const translateY = -8 * v;
    const rotation = -0.5 + 1 * v;
    return {
      transform: [{ translateY }, { rotate: `${rotation}deg` }],
    };
  });

  const current = fleetPresets[fleet];

  const statusTitle =
    fleet === 'quiet1' || fleet === 'quiet2'
      ? `The Quiet Glide is ${active ? 'Active' : 'Idle'}`
      : `${current.label} is ${active ? 'Active' : 'Idle'}`;

  const batteryText = `Battery: ${current.battery}% · ${current.range} range remaining`;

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
          <Text style={styles.headerTitle}>X-Ray Synapse Filter</Text>
          <View style={{ width: 32 }} />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          <FleetChip
            label="⛵ Quiet Glide I"
            selected={fleet === 'quiet1'}
            onPress={() => setFleet('quiet1')}
          />
          <FleetChip
            label="⛵ Quiet Glide II"
            selected={fleet === 'quiet2'}
            onPress={() => setFleet('quiet2')}
          />
          <FleetChip
            label="🚌 Village Shuttle"
            selected={fleet === 'shuttle'}
            onPress={() => setFleet('shuttle')}
          />
          <FleetChip
            label="🚌 Forest Run"
            selected={fleet === 'forest'}
            onPress={() => setFleet('forest')}
          />
        </ScrollView>

        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.boatStage}
          onPress={() => setBoatTooltip(true)}
        >
          <LinearGradient
            colors={['#050907', '#0B1510']}
            style={StyleSheet.absoluteFill}
          />
          <Animated.View style={[styles.lake, lakeStyle]} />
          <Animated.View style={[styles.boatWrapper, boatFloatStyle]}>
            <FleetBoat fleet={fleet} />
          </Animated.View>
          <View style={styles.boatHintRow}>
            <Text style={styles.boatHint}>Tap to inspect ›</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.filterLabel}>X-Ray Synapse Filter</Text>

        <View style={styles.statsRow}>
          <StatCard label="Range" value={current.range} />
          <StatCard
            label="Diesel Saved"
            value={current.diesel === 0 ? '0 L/day' : `${current.diesel} L/day saved`}
          />
          <StatCard label="Noise Level" value={current.noise} />
        </View>

        <WoodPanel>
          <View style={styles.woodContent}>
            <View style={styles.woodTextBlock}>
              <Text style={styles.woodTitle} testID="fleet-status">
                {statusTitle}
              </Text>
              <Text style={styles.woodSubtitle} testID="fleet-battery">
                {batteryText}
              </Text>
            </View>
            <StoneToggle value={active} onToggle={setActive} />
          </View>
          <BatteryBar percentage={current.battery} />
        </WoodPanel>
      </ScrollView>

      {boatTooltip && (
        <TooltipOverlay onDismiss={() => setBoatTooltip(false)}>
          <Text style={styles.tooltipText}>
            🔍 Shell Motor Pack: 4-cell teal battery + silent brushless motor.
            Zero emissions. 22hr range. Hull unchanged — heritage guaranteed.
          </Text>
        </TooltipOverlay>
      )}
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
  chipsRow: { paddingVertical: 6, columnGap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 0.5,
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: TEAL_FAINT,
    borderColor: BORDER_TEAL,
  },
  chipUnselected: {
    backgroundColor: BG_SURFACE,
    borderColor: BORDER_WHITE,
  },
  chipTextSelected: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: TEAL,
  },
  chipText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: TEXT_SECONDARY,
  },
  boatStage: {
    marginTop: 16,
    height: 240,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
  },
  lake: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 80,
    backgroundColor: 'rgba(0,232,168,0.18)',
  },
  boatWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boatHintRow: { position: 'absolute', right: 12, bottom: 10 },
  boatHint: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: TEXT_SECONDARY,
  },
  filterLabel: {
    marginTop: 14,
    textAlign: 'center',
    fontFamily: 'DMSans_500Medium',
    fontSize: 16,
    color: TEXT_PRIMARY,
  },
  statsRow: {
    marginTop: 16,
    flexDirection: 'row',
    columnGap: 8,
  },
  statCard: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: BORDER_WHITE,
    backgroundColor: BG_SURFACE,
    alignItems: 'center',
  },
  statLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: TEXT_SECONDARY,
    marginBottom: 4,
  },
  statValue: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: TEXT_PRIMARY,
  },
  woodContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  woodTextBlock: { flex: 1, paddingRight: 12 },
  woodTitle: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: AMBER_TEXT,
    marginBottom: 2,
  },
  woodSubtitle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: AMBER_SUB,
  },
  batteryContainer: { marginTop: 12 },
  batteryLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  batteryLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: TEXT_MUTED,
    letterSpacing: 2,
  },
  batteryPercent: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: AMBER_TEXT,
  },
  batteryTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.7)',
    overflow: 'hidden',
  },
  batteryFill: { height: '100%', borderRadius: 2 },
  tooltipText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: TEXT_PRIMARY,
  },
});
