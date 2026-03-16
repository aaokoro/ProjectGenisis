import React, { useEffect } from 'react';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { TEAL } from '../constants/colors';

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Props = { fleet: 'quiet1' | 'quiet2' | 'shuttle' | 'forest' };

export default function FleetBoat(_props: Props) {
  const flicker = useSharedValue(0.85);

  useEffect(() => {
    flicker.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );
  }, [flicker]);

  const xrayProps = useAnimatedProps(() => ({
    opacity: flicker.value,
  }));

  return (
    <Svg width={260} height={120} viewBox="0 0 260 120">
      <Path
        d="M20 70 L60 100 L200 100 L240 70 Q210 80 150 80 Q90 80 50 70 Z"
        fill="#3A2010"
        stroke="#5A3520"
        strokeWidth={3}
      />
      <AnimatedRect
        x={90}
        y={58}
        width={60}
        height={18}
        rx={4}
        stroke={TEAL}
        strokeWidth={1.4}
        fill="rgba(0,232,168,0.08)"
        animatedProps={xrayProps}
      />
      {[0, 1, 2, 3].map((i) => (
        <AnimatedRect
          key={i}
          x={94 + i * 14}
          y={61}
          width={10}
          height={12}
          rx={2}
          stroke={TEAL}
          strokeWidth={1}
          fill="rgba(0,232,168,0.25)"
          animatedProps={xrayProps}
        />
      ))}
      <AnimatedCircle
        cx={170}
        cy={68}
        r={10}
        stroke={TEAL}
        strokeWidth={1.6}
        fill="rgba(0,232,168,0.08)"
        animatedProps={xrayProps}
      />
      <AnimatedCircle
        cx={170}
        cy={68}
        r={4}
        stroke={TEAL}
        strokeWidth={1.2}
        fill="rgba(0,232,168,0.3)"
        animatedProps={xrayProps}
      />
      <Path
        d="M150 67 Q160 60 170 60"
        stroke={TEAL}
        strokeWidth={1}
        strokeDasharray="4 4"
        fill="none"
      />
      <Path
        d="M60 102 Q130 112 200 102"
        stroke="rgba(0,232,168,0.45)"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </Svg>
  );
}
