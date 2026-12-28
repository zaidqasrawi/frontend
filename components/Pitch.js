import React from 'react';
import Svg, { Rect, Line, Circle, Path, G } from 'react-native-svg';
import { colors } from './theme';

// Pitch drawn in metres: 68 x 105.
export default function Pitch({ width, children, muted = false }) {
  const h = (width * 105) / 68;
  const line = muted ? 'rgba(255,255,255,0.55)' : colors.chalk;
  const sw = 0.35;
  return (
    <Svg width={width} height={h} viewBox="0 0 68 105">
      <Rect x="0" y="0" width="68" height="105" fill={colors.pitch} />
      {Array.from({ length: 7 }).map((_, i) => (
        <Rect key={i} x="0" y={i * 15} width="68" height="7.5" fill={colors.pitchAlt} />
      ))}
      <G stroke={line} strokeWidth={sw} fill="none">
        <Rect x="2" y="2" width="64" height="101" />
        <Line x1="2" y1="52.5" x2="66" y2="52.5" />
        <Circle cx="34" cy="52.5" r="9.15" />
        <Circle cx="34" cy="52.5" r="0.5" fill={line} />
        <Rect x="13.85" y="2" width="40.3" height="16.5" />
        <Rect x="24.85" y="2" width="18.3" height="5.5" />
        <Rect x="13.85" y="86.5" width="40.3" height="16.5" />
        <Rect x="24.85" y="97.5" width="18.3" height="5.5" />
        <Path d="M 26.7 18.5 A 9.15 9.15 0 0 0 41.3 18.5" />
        <Path d="M 26.7 86.5 A 9.15 9.15 0 0 1 41.3 86.5" />
      </G>
      {children}
    </Svg>
  );
}
