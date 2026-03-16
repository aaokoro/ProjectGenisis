import React, { useEffect } from 'react';
import { StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import Svg, { Rect, Path, Circle, Text as SvgText, Ellipse } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { TEAL, TEXT_PRIMARY } from '../constants/colors';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Props = {
  onPressPort: () => void;
  onPressNorthPavilion: () => void;
  onPressSouthPavilion: () => void;
};

export default function MapSVG({
  onPressPort,
  onPressNorthPavilion,
  onPressSouthPavilion,
}: Props) {
  const ring1 = useSharedValue(0);
  const ring2 = useSharedValue(0);
  const portOpacity = useSharedValue(0.5);

  useEffect(() => {
    ring1.value = withRepeat(
      withTiming(1, { duration: 2500, easing: Easing.out(Easing.quad) }),
      -1,
      false
    );
    ring2.value = withDelay(
      1250,
      withRepeat(
        withTiming(1, { duration: 2500, easing: Easing.out(Easing.quad) }),
        -1,
        false
      )
    );
    portOpacity.value = withRepeat(
      withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );
  }, [ring1, ring2, portOpacity]);

  const animatedRing1 = useAnimatedProps(() => ({
    r: 6 + 24 * ring1.value,
    opacity: 1 - ring1.value,
  }));
  const animatedRing2 = useAnimatedProps(() => ({
    r: 6 + 24 * ring2.value,
    opacity: 1 - ring2.value,
  }));
  const animatedPort = useAnimatedProps(() => ({
    opacity: portOpacity.value,
  }));

  const cx = 195;
  const cy = 420;

  return (
    <View style={styles.container}>
      <Svg width="100%" height="100%" viewBox="0 0 390 844">
        {Array.from({ length: 14 }, (_, i) => (
          <Rect
            key={`v-${i}`}
            x={i * 30}
            y={0}
            width={0.5}
            height={844}
            fill="rgba(0,60,40,0.35)"
          />
        ))}
        {Array.from({ length: 29 }, (_, i) => (
          <Rect
            key={`h-${i}`}
            x={0}
            y={i * 30}
            width={390}
            height={0.5}
            fill="rgba(0,60,40,0.35)"
          />
        ))}
        <Path
          d="M20 700 L120 620 L260 640 L380 560"
          stroke="rgba(0,200,140,0.4)"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <Path
          d="M40 520 L170 480 L320 420"
          stroke="rgba(0,200,140,0.3)"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <Path
          d="M60 350 L200 360 L340 340"
          stroke="rgba(0,200,140,0.25)"
          strokeWidth={4}
        />
        <Path d="M150 760 L230 720" stroke="rgba(0,200,140,0.25)" strokeWidth={4} />
        <Rect x={60} y={600} width={28} height={22} fill="rgba(255,255,255,0.05)" />
        <Rect x={90} y={610} width={24} height={20} fill="rgba(255,255,255,0.05)" />
        <Rect x={260} y={530} width={34} height={26} fill="rgba(255,255,255,0.05)" />
        <Rect x={210} y={450} width={32} height={22} fill="rgba(255,255,255,0.05)" />
        <Rect x={130} y={430} width={30} height={24} fill="rgba(255,255,255,0.05)" />
        <Ellipse
          cx={cx}
          cy={cy}
          rx={54}
          ry={26}
          stroke="rgba(0,232,168,0.5)"
          strokeDasharray="6 8"
          strokeWidth={1.4}
          fill="none"
        />
        <Ellipse
          cx={80}
          cy={520}
          rx={40}
          ry={20}
          stroke="rgba(0,232,168,0.4)"
          strokeDasharray="4 8"
          strokeWidth={1.2}
          fill="none"
        />
        <AnimatedCircle
          cx={cx}
          cy={cy}
          stroke={TEAL}
          strokeWidth={1.2}
          fill="none"
          animatedProps={animatedRing1}
        />
        <AnimatedCircle
          cx={cx}
          cy={cy}
          stroke={TEAL}
          strokeWidth={1.2}
          fill="none"
          animatedProps={animatedRing2}
        />
        <Circle cx={cx} cy={cy} r={7} fill={TEAL} />
        <AnimatedCircle
          cx={195}
          cy={80}
          r={7}
          fill={TEAL}
          animatedProps={animatedPort}
        />
        <Path
          d="M90 520 L110 540 L90 560 L70 540 Z"
          fill="rgba(0,232,168,0.2)"
          stroke={TEAL}
          strokeWidth={1}
        />
        <Path
          d="M290 540 L310 560 L290 580 L270 560 Z"
          fill="rgba(0,232,168,0.2)"
          stroke={TEAL}
          strokeWidth={1}
        />
        <Rect x={170} y={60} rx={10} ry={10} width={50} height={20} fill="rgba(0,0,0,0.6)" />
        <SvgText x={195} y={74} fill={TEXT_PRIMARY} fontSize={9} textAnchor="middle">
          Port
        </SvgText>
        <Rect
          x={cx - 40}
          y={cy - 40}
          rx={10}
          ry={10}
          width={80}
          height={22}
          fill="rgba(0,0,0,0.7)"
        />
        <SvgText x={cx} y={cy - 25} fill={TEXT_PRIMARY} fontSize={9} textAnchor="middle">
          Town Square
        </SvgText>
        <Rect x={230} y={520} rx={10} ry={10} width={110} height={22} fill="rgba(0,0,0,0.7)" />
        <SvgText x={285} y={535} fill={TEXT_PRIMARY} fontSize={9} textAnchor="middle">
          Synapse Pavilions
        </SvgText>
      </Svg>
      <TouchableWithoutFeedback onPress={onPressPort}>
        <View style={styles.hitPort} />
      </TouchableWithoutFeedback>
      <TouchableWithoutFeedback onPress={onPressNorthPavilion}>
        <View style={styles.hitNorth} />
      </TouchableWithoutFeedback>
      <TouchableWithoutFeedback onPress={onPressSouthPavilion}>
        <View style={styles.hitSouth} />
      </TouchableWithoutFeedback>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hitPort: {
    position: 'absolute',
    top: '10%',
    left: '40%',
    width: 80,
    height: 50,
  },
  hitNorth: {
    position: 'absolute',
    top: '58%',
    left: '8%',
    width: 100,
    height: 80,
  },
  hitSouth: {
    position: 'absolute',
    top: '61%',
    right: '8%',
    width: 100,
    height: 80,
  },
});
