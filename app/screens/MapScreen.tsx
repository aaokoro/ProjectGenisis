import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  BG_DEEP,
  BG_MID,
  TEAL,
  TEAL_FAINT,
  BORDER_TEAL,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
  TEXT_MUTED,
} from '../constants/colors';
import MapSVG from '../components/MapSVG';
import EnergyTicker from '../components/EnergyTicker';
import TooltipOverlay from '../components/TooltipOverlay';
import { useTickerMessages } from '../hooks/useTickerMessages';
import { MainTabParamList } from '../navigation/TabNavigator';

type Props = BottomTabScreenProps<MainTabParamList, 'Map'>;
type TooltipKey = 'port' | 'north' | 'south' | null;

export default function MapScreen({ navigation }: Props) {
  const [tooltip, setTooltip] = useState<TooltipKey>(null);
  const tickerMessage = useTickerMessages();

  const closeTooltip = () => setTooltip(null);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.root}>
        <MapSVG
          onPressPort={() => setTooltip('port')}
          onPressNorthPavilion={() => setTooltip('north')}
          onPressSouthPavilion={() => setTooltip('south')}
        />

        <View style={styles.statsRow}>
          <View style={styles.statsCardLeft}>
            <Text style={styles.statsLabel}>Total Clean Energy Today</Text>
            <Text style={styles.statsValue}>420 kWh</Text>
          </View>
          <View style={styles.statsCardRight}>
            <Text style={styles.statsLabel}>Community Benefit</Text>
            <Text style={styles.statsSubValue}>
              Town Wi-Fi{'\n'}Powered by You! ✦
            </Text>
          </View>
        </View>

        <View style={styles.tickerWrapper}>
          <EnergyTicker message={tickerMessage} />
        </View>

        {tooltip !== null && (
          <TooltipOverlay onDismiss={closeTooltip}>
            {tooltip === 'port' && (
              <Text style={styles.tooltipText}>
                ⚡ Induction Zone — Port: Copper coils buried 10cm under harbour
                stone. Zero excavation of visible surfaces.
              </Text>
            )}
            {tooltip === 'north' && (
              <Text style={styles.tooltipText}>
                🌿 Synapse Pavilion: Hand-built from local timber and mountain
                stone. Fast-charge cable hidden inside a carved wooden pillar.
              </Text>
            )}
            {tooltip === 'south' && (
              <Text style={styles.tooltipText}>
                🌿 Synapse Pavilion South: Powers the Village Bus fleet. Stone
                exterior indistinguishable from a 300-year-old structure.
              </Text>
            )}
          </TooltipOverlay>
        )}

        <View style={styles.tabBarContainer}>
          <View style={styles.tabBar}>
            <View style={styles.tabItem}>
              <Text style={styles.tabIconActive}>🗺</Text>
              <Text style={styles.tabLabelActive}>Map</Text>
              <View style={styles.activeDot} />
            </View>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => navigation.navigate('Community')}
            >
              <Text style={styles.tabIcon}>👥</Text>
              <Text style={styles.tabLabel}>Impact</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => navigation.navigate('Business')}
            >
              <Text style={styles.tabIcon}>💲</Text>
              <Text style={styles.tabLabel}>Model</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => navigation.navigate('Retrofit')}
            >
              <Text style={styles.tabIcon}>⚡</Text>
              <Text style={styles.tabLabel}>Fleet</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG_DEEP },
  root: { flex: 1 },
  statsRow: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    columnGap: 8,
  },
  statsCardLeft: {
    flex: 1.2,
    padding: 12,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: BG_MID,
  },
  statsCardRight: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    backgroundColor: BG_MID,
  },
  statsLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: TEXT_SECONDARY,
    marginBottom: 4,
  },
  statsValue: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 20,
    color: TEXT_PRIMARY,
  },
  statsSubValue: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: TEAL,
  },
  tickerWrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 96,
  },
  tooltipText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: TEXT_PRIMARY,
  },
  tabBarContainer: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 50,
    backgroundColor: 'rgba(6,12,9,0.95)',
    borderWidth: 0.5,
    borderColor: BORDER_TEAL,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tabItem: { flex: 1, alignItems: 'center' },
  tabIconActive: { fontSize: 18 },
  tabLabelActive: {
    marginTop: 2,
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: TEAL,
  },
  activeDot: {
    marginTop: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: TEAL,
  },
  tabIcon: { fontSize: 18 },
  tabLabel: {
    marginTop: 2,
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: TEXT_MUTED,
  },
});
