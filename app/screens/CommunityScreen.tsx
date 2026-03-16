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
import Svg, { Rect, Path } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {
  BG_DEEP,
  BG_MID,
  BG_SURFACE,
  TEAL,
  TEAL_FAINT,
  BORDER_TEAL,
  BORDER_WHITE,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
  TEXT_MUTED,
} from '../constants/colors';
import ProgressRing from '../components/ProgressRing';

type TabKey = 'water' | 'wifi' | 'lighting';

const BAR_COUNT = 7;

function BreathingBar({ index }: { index: number }) {
  const scaleY = useSharedValue(0.85);
  useEffect(() => {
    scaleY.value = withDelay(
      index * 120,
      withRepeat(
        withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) }),
        -1,
        true
      )
    );
  }, [index, scaleY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scaleY: scaleY.value }],
    opacity: 0.5 + (scaleY.value - 0.85) * 2,
  }));

  const barWidth = 12;
  const gap = 10;
  const baseX = 150;
  const x = baseX + index * (barWidth + gap);
  const baseHeight = 40 + (index % 3) * 10;
  const y = 150 - baseHeight;

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: x,
          top: y,
          width: barWidth,
          height: baseHeight,
          transformOrigin: 'bottom',
        },
        animatedStyle,
      ]}
    >
      <Svg width={barWidth} height={baseHeight}>
        <Rect
          x={0}
          y={0}
          width={barWidth}
          height={baseHeight}
          rx={4}
          fill={TEAL}
          opacity={0.8}
        />
      </Svg>
    </Animated.View>
  );
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[
        styles.tabButton,
        active ? styles.tabButtonActive : styles.tabButtonInactive,
      ]}
      onPress={onPress}
    >
      <Text style={active ? styles.tabTextActive : styles.tabTextInactive}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function InsightRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.insightRow}>
      <Text style={styles.insightLabel}>{label}</Text>
      <Text style={styles.insightValue}>{value}</Text>
    </View>
  );
}

export default function CommunityScreen() {
  const navigation = useNavigation();
  const [tab, setTab] = useState<TabKey>('water');

  const shimmerX = useSharedValue(-100);
  useEffect(() => {
    shimmerX.value = withRepeat(
      withTiming(200, { duration: 2000, easing: Easing.linear }),
      -1,
      false
    );
  }, [shimmerX]);

  const progressShimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerX.value }],
  }));

  const label =
    tab === 'water'
      ? "Today, Serendell's footsteps have purified:"
      : tab === 'wifi'
        ? 'Hours of free Wi-Fi provided today:'
        : 'Street lamps powered this evening:';

  const mainValue =
    tab === 'water' ? '15,000' : tab === 'wifi' ? '1,248' : '34';
  const unit = tab === 'water' ? 'Liters' : tab === 'wifi' ? 'Hours' : 'Lamps';
  const sub =
    tab === 'water'
      ? 'of Drinking Water'
      : tab === 'wifi'
        ? 'of community connectivity'
        : 'lighting the old town';

  const goalPercent = tab === 'water' ? 0.75 : tab === 'wifi' ? 0.88 : 0.45;
  const goalName =
    tab === 'water'
      ? 'New Port Lighting'
      : tab === 'wifi'
        ? 'Community Hub Solar'
        : 'Harbour Floodlights';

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
          <Text style={styles.headerTitle}>Kinetic Tile Contribution</Text>
          <View style={{ width: 32 }} />
        </View>

        <View style={styles.tabRow}>
          <TabButton
            label="💧 Water"
            active={tab === 'water'}
            onPress={() => setTab('water')}
          />
          <TabButton
            label="📶 Wi-Fi"
            active={tab === 'wifi'}
            onPress={() => setTab('wifi')}
          />
          <TabButton
            label="💡 Lighting"
            active={tab === 'lighting'}
            onPress={() => setTab('lighting')}
          />
        </View>

        <View style={styles.heroCard}>
          <Svg width="100%" height={180}>
            <Path
              d="M90 20 L130 80 L80 150 L40 80 Z"
              fill="rgba(0,232,168,0.08)"
              stroke={TEAL}
              strokeWidth={1}
            />
            <Rect
              x={60}
              y={50}
              width={40}
              height={18}
              rx={6}
              fill="rgba(0,232,168,0.2)"
            />
          </Svg>
          {Array.from({ length: BAR_COUNT }, (_, i) => (
            <BreathingBar key={i} index={i} />
          ))}
        </View>

        <View style={styles.impactBlock}>
          <Text style={styles.smallLabel}>{label}</Text>
          <View style={styles.valueRow}>
            <Text style={styles.mainValue}>{mainValue}</Text>
            <Text style={styles.unit}>{unit}</Text>
          </View>
          <Text style={styles.sub}>{sub}</Text>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <Animated.View
              style={[styles.progressShimmer, progressShimmerStyle]}
            />
          </View>
        </View>

        <View style={styles.goalCard}>
          <ProgressRing size={48} strokeWidth={4} progress={goalPercent} />
          <View style={styles.goalTextBlock}>
            <Text style={styles.goalLabel}>Progress toward next goal</Text>
            <Text style={styles.goalName}>{goalName}</Text>
          </View>
        </View>

        <View style={styles.insightCard}>
          <InsightRow label="Tourist footfall today" value="2,847 steps" />
          <InsightRow label="Energy harvested" value="4.3 Wh" />
          <InsightRow label="CO₂ offset equivalent" value="0.8 kg" />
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
    marginBottom: 16,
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
  tabRow: { flexDirection: 'row', columnGap: 8, marginBottom: 20 },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 0.5,
  },
  tabButtonActive: {
    backgroundColor: TEAL_FAINT,
    borderColor: BORDER_TEAL,
  },
  tabButtonInactive: {
    backgroundColor: 'transparent',
    borderColor: BORDER_WHITE,
  },
  tabTextActive: {
    textAlign: 'center',
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: TEAL,
  },
  tabTextInactive: {
    textAlign: 'center',
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: TEXT_MUTED,
  },
  heroCard: {
    height: 180,
    borderRadius: 24,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: BG_MID,
    marginBottom: 20,
    overflow: 'hidden',
  },
  impactBlock: { marginBottom: 20 },
  smallLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: TEXT_SECONDARY,
    marginBottom: 6,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  mainValue: {
    fontFamily: 'Cinzel_600SemiBold',
    fontSize: 48,
    color: TEXT_PRIMARY,
    marginRight: 8,
  },
  unit: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 20,
    color: TEXT_PRIMARY,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: TEXT_SECONDARY,
  },
  progressContainer: { marginBottom: 18 },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  progressShimmer: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '40%',
    height: '100%',
    backgroundColor: TEAL_FAINT,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 18,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: TEAL_FAINT,
    marginBottom: 20,
  },
  goalTextBlock: { marginLeft: 12 },
  goalLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: TEXT_SECONDARY,
  },
  goalName: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 15,
    color: TEXT_PRIMARY,
    marginTop: 2,
  },
  insightCard: {
    borderRadius: 18,
    padding: 14,
    backgroundColor: BG_SURFACE,
  },
  insightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  insightLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: TEXT_SECONDARY,
  },
  insightValue: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: TEXT_PRIMARY,
  },
});
