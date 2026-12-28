import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Rect } from 'react-native-svg';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { colors, fatigue, radius, type } from './theme';
import { PLAYERS, heatGrid, COLS, ROWS } from './mock';
import Pitch from './Pitch';
import { heatColor } from './HeatmapScreen';
import { Card, FatigueBadge, FatigueMeter, IconRow, NumberBadge, Sparkline, Stat } from './ui';

export default function PlayerDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const p = PLAYERS.find((x) => x.id === id);
  if (!p) return null;
  const f = fatigue[p.fatigue];
  const grid = heatGrid(p);
  const miniW = Math.max((width - 72) * 0.62, 1);
  const chartW = Math.max(width - 72, 1);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <View style={s.nav}>
        <Pressable onPress={() => router.back()} style={s.back}>
          <Ionicons name="chevron-back" size={22} color={colors.ink} />
        </Pressable>
        <Text style={type.h2}>Player #{p.number}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <NumberBadge number={p.number} level={p.fatigue} size={56} />
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={type.h1}>{p.role}</Text>
              <FatigueBadge level={p.fatigue} />
            </View>
          </View>

          <View style={{ marginTop: 22 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={type.small}>Fatigue index</Text>
              <Text style={[type.num, { fontSize: 16, color: f.color }]}>{p.score}/100</Text>
            </View>
            <FatigueMeter score={p.score} height={12} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={type.small}>Normal</Text>
              <Text style={type.small}>Moderate</Text>
              <Text style={type.small}>High</Text>
            </View>
          </View>

          <View style={[s.why, { backgroundColor: f.soft }]}>
            <Ionicons name="pulse" size={18} color={f.color} />
            <Text style={{ flex: 1, color: colors.ink, fontSize: 13, lineHeight: 19 }}>{p.why}</Text>
          </View>
        </Card>

        <View style={s.grid}>
          <Stat label="Speed now" value={p.speed.toFixed(1)} unit="km/h" />
          <Stat label="Top speed" value={p.topSpeed.toFixed(1)} unit="km/h" />
          <Stat label="Distance" value={(p.distance / 1000).toFixed(2)} unit="km" />
          <Stat label="Sprints" value={p.sprints} />
          <Stat label="High-intensity run" value={p.hiRatio} unit="%" />
          <Stat label="Accel. events" value={p.accel} />
        </View>

        <Card>
          <Text style={type.h2}>Fatigue over the session</Text>
          <Text style={[type.small, { marginTop: 2, marginBottom: 12 }]}>Updated from speed, acceleration and distance</Text>
          <Sparkline data={p.trend} width={chartW} color={f.color} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
            <Text style={type.small}>Start</Text>
            <Text style={type.small}>Now</Text>
          </View>
        </Card>

        <Card style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          <View style={{ borderRadius: radius.md, overflow: 'hidden' }}>
            <Pitch width={miniW} muted>
              {grid.map((row, r) =>
                row.map((v, c) =>
                  v > 0.12 ? <Rect key={`${r}-${c}`} x={(c * 68) / COLS} y={(r * 105) / ROWS} width={68 / COLS} height={105 / ROWS} fill={heatColor(v)} /> : null
                )
              )}
            </Pitch>
          </View>
          <View style={{ flex: 1, gap: 10 }}>
            <Text style={type.h2}>Where he played</Text>
            <Text style={type.small}>Most time spent in the warmest zone.</Text>
            <Pressable onPress={() => router.push('/heatmap')}>
              <Text style={{ color: colors.accent, fontWeight: '700', fontSize: 13 }}>Open full heatmap</Text>
            </Pressable>
          </View>
        </Card>

        <Card style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <IconRow icon="hardware-chip-outline" text={p.device.id} />
          <IconRow icon="battery-half-outline" text={`${p.device.battery}%`} />
          <IconRow icon="navigate-outline" text={`${p.device.sats} sats`} />
          <IconRow icon="speedometer-outline" text={`${p.device.latency} ms`} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  nav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 8 },
  back: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  why: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', padding: 14, borderRadius: radius.md, marginTop: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
