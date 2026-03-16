import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);

const NODES = [
  { cx: 80, cy: 80 },
  { cx: 200, cy: 60 },
  { cx: 320, cy: 120 },
  { cx: 100, cy: 200 },
  { cx: 260, cy: 220 },
  { cx: 180, cy: 320 },
];

const LINES = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 0, to: 3 },
  { from: 3, to: 4 },
  { from: 4, to: 5 },
  { from: 2, to: 4 },
];

function PulsingNode({
  cx,
  cy,
  delayMs,
}: {
  cx: number;
  cy: number;
  delayMs: number;
}) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withDelay(
          delayMs,
          withTiming(1.5, { duration: 1500, easing: Easing.out(Easing.quad) })
        ),
        withTiming(1, { duration: 1500, easing: Easing.in(Easing.quad) })
      ),
      -1,
      false
    );
    opacity.value = withRepeat(
      withSequence(
        withDelay(
          delayMs,
          withTiming(1, { duration: 1500, easing: Easing.out(Easing.quad) })
        ),
        withTiming(0.3, { duration: 1500, easing: Easing.in(Easing.quad) })
      ),
      -1,
      false
    );
  }, [delayMs, scale, opacity]);

  const animatedProps = useAnimatedProps(() => ({
    opacity: opacity.value,
    r: 6 * scale.value,
  }));

  return (
    <AnimatedCircle
      cx={cx}
      cy={cy}
      r={6}
      fill="#00E8A8"
      animatedProps={animatedProps}
    />
  );
}

function FlowingLine({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  const offset = useSharedValue(0);

  useEffect(() => {
    offset.value = withRepeat(
      withTiming(40, { duration: 2000, easing: Easing.linear }),
      -1,
      false
    );
  }, [offset]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: offset.value,
  }));

  return (
    <AnimatedLine
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="rgba(0,232,168,0.35)"
      strokeWidth={1.4}
      strokeDasharray="6 10"
      animatedProps={animatedProps}
    />
  );
}

export default function SynapseNetwork() {
  return (
    <Svg style={styles.svg} width="100%" height="100%" viewBox="0 0 390 400">
      {LINES.map((l, i) => (
        <FlowingLine
          key={`line-${i}`}
          x1={NODES[l.from].cx}
          y1={NODES[l.from].cy}
          x2={NODES[l.to].cx}
          y2={NODES[l.to].cy}
        />
      ))}
      {NODES.map((n, i) => (
        <PulsingNode
          key={`node-${i}`}
          cx={n.cx}
          cy={n.cy}
          delayMs={i * 240}
        />
      ))}
    </Svg>
  );
}

const styles = StyleSheet.create({
  svg: {
    position: 'absolute',
    bottom: 0,
  },
});
