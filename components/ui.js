import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { colors, fatigue, radius, shadow, type } from './theme';

export const Card = ({ style, children }) => <View style={[ui.card, style]}>{children}</View>;

export const ScreenHeader = ({ title, subtitle, right }) => (
  <View style={ui.header}>
    <View style={{ flex: 1 }}>
      <Text style={type.h1}>{title}</Text>
      {!!subtitle && <Text style={[type.small, { marginTop: 2, fontSize: 13 }]}>{subtitle}</Text>}
    </View>
    {right}
  </View>
);

export const FatigueBadge = ({ level, compact }) => {
  const f = fatigue[level];
  return (
    <View style={[ui.badge, { backgroundColor: f.soft }]}>
      <View style={[ui.badgeDot, { backgroundColor: f.color }]} />
      <Text style={[ui.badgeText, { color: f.color }]}>{compact ? f.label.split(' ')[0] : f.label}</Text>
    </View>
  );
};

export const NumberBadge = ({ number, level, size = 44 }) => (
  <View
    style={{
      width: size, height: size, borderRadius: size / 2, backgroundColor: colors.ink,
      alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: fatigue[level].color,
    }}
  >
    <Text style={{ color: '#fff', fontWeight: '800', fontSize: size * 0.38, fontVariant: ['tabular-nums'] }}>{number}</Text>
  </View>
);

// Three-zone fatigue meter (Normal / Moderate / High) with a marker for the 0-100 score.
export const FatigueMeter = ({ score, height = 10 }) => (
  <View>
    <View style={{ flexDirection: 'row', height, borderRadius: height, overflow: 'hidden', gap: 2 }}>
      <View style={{ flex: 40, backgroundColor: fatigue.normal.color, opacity: 0.9 }} />
      <View style={{ flex: 30, backgroundColor: fatigue.moderate.color, opacity: 0.9 }} />
      <View style={{ flex: 30, backgroundColor: fatigue.high.color, opacity: 0.9 }} />
    </View>
    <View style={{ position: 'absolute', left: `${score}%`, top: -4, marginLeft: -3 }}>
      <View style={{ width: 6, height: height + 8, borderRadius: 3, backgroundColor: colors.ink, borderWidth: 1.5, borderColor: '#fff' }} />
    </View>
  </View>
);

export const Stat = ({ label, value, unit }) => (
  <View style={ui.stat}>
    <Text style={type.small}>{label}</Text>
    <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
      <Text style={[type.num, { fontSize: 24 }]}>{value}</Text>
      {!!unit && <Text style={[type.small, { marginLeft: 3 }]}>{unit}</Text>}
    </View>
  </View>
);

export const Segmented = ({ options, value, onChange }) => (
  <View style={ui.seg}>
    {options.map((o) => {
      const active = o.value === value;
      return (
        <Pressable key={o.value} onPress={() => onChange(o.value)} style={[ui.segItem, active && ui.segActive]}>
          <Text style={[ui.segText, active && { color: colors.ink }]}>{o.label}</Text>
        </Pressable>
      );
    })}
  </View>
);

export const Chip = ({ label, active, onPress, dot }) => (
  <Pressable onPress={onPress} style={[ui.chip, active && { backgroundColor: colors.ink, borderColor: colors.ink }]}>
    {dot && <View style={[ui.badgeDot, { backgroundColor: dot }]} />}
    <Text style={[ui.chipText, active && { color: '#fff' }]}>{label}</Text>
  </Pressable>
);

export const IconRow = ({ icon, text, color = colors.inkSoft }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
    <Ionicons name={icon} size={14} color={color} />
    <Text style={{ fontSize: 12, color, fontWeight: '600' }}>{text}</Text>
  </View>
);

export const Sparkline = ({ data, width, height = 90, color = colors.accent }) => {
  const step = width / (data.length - 1);
  const pts = data.map((v, i) => [i * step, height - (v / 100) * (height - 8) - 4]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  return (
    <Svg width={width} height={height}>
      <Defs>
        <SvgGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity="0.25" />
          <Stop offset="1" stopColor={color} stopOpacity="0" />
        </SvgGradient>
      </Defs>
      <Path d={`${d} L ${width} ${height} L 0 ${height} Z`} fill="url(#area)" />
      <Path d={d} stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
};

export const ui = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: 16, ...shadow },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill, gap: 6, alignSelf: 'flex-start' },
  badgeDot: { width: 7, height: 7, borderRadius: 4 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  stat: { flex: 1, minWidth: '45%', backgroundColor: colors.bg, borderRadius: radius.md, padding: 14 },
  seg: { flexDirection: 'row', backgroundColor: '#E6EAE6', borderRadius: radius.pill, padding: 3 },
  segItem: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: radius.pill },
  segActive: { backgroundColor: '#fff', ...shadow, shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  segText: { fontSize: 13, fontWeight: '700', color: colors.muted },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 9, borderRadius: radius.pill, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.line },
  chipText: { fontSize: 13, fontWeight: '700', color: colors.inkSoft },
});
