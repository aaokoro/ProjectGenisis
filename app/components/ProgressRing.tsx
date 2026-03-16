import React from 'react';
import Svg, { Circle } from 'react-native-svg';
import { TEAL, BORDER_TEAL } from '../constants/colors';

type Props = {
  size: number;
  strokeWidth: number;
  progress: number;
};

export default function ProgressRing({ size, strokeWidth, progress }: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - circumference * Math.min(1, Math.max(0, progress));

  return (
    <Svg width={size} height={size}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={BORDER_TEAL}
        strokeWidth={strokeWidth}
        fill="transparent"
      />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={TEAL}
        strokeWidth={strokeWidth}
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={offset}
        strokeLinecap="round"
        fill="transparent"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </Svg>
  );
}
