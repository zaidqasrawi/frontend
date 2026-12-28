import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Rect } from 'react-native-svg';

import { radius, type } from './theme';
import { PLAYERS, heatGrid, COLS, ROWS } from './mock';
import Pitch from './Pitch';
import { Card, Chip, ScreenHeader, Segmented } from './ui';

export const heatColor = (v) => `hsla(${Math.round(58 - v * 58)}, 95%, 55%, ${Math.min(0.85, 0.15 + v * 0.8)})`;

const WINDOWS = [
  { value: 'full', label: 'Full session' },
  { value: 'first', label: 'First half' },
  { value: 'recent', label: 'Last 10 min' },
];

export default function HeatmapScreen() {
  const [playerId, setPlayerId] = useState('p3');
  const [win, setWin] = useState('full');
  const { width } = useWindowDimensions();
  const player = PLAYERS.find((p) => p.id === playerId);
  const grid = useMemo(() => heatGrid(player, win), [player, win]);
  const pitchW = Math.max(width - 40, 1);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScreenHeader title="Heatmap" subtitle="Where each player spends their time" />
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
          {PLAYERS.map((p) => (
            <Chip key={p.id} label={`#${p.number}`} active={p.id === playerId} onPress={() => setPlayerId(p.id)} />
          ))}
        </ScrollView>

        <View style={{ paddingHorizontal: 20, gap: 14, marginTop: 16 }}>
          <Segmented options={WINDOWS} value={win} onChange={setWin} />

          <View style={s.pitchWrap}>
            <Pitch width={pitchW} muted>
              {grid.map((row, r) =>
                row.map((v, c) =>
                  v > 0.1 ? (
                    <Rect key={`${r}-${c}`} x={(c * 68) / COLS} y={(r * 105) / ROWS} width={68 / COLS} height={105 / ROWS} rx={1.2} fill={heatColor(v)} />
                  ) : null
                )
              )}
            </Pitch>
          </View>

          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              <Text style={type.h2}>#{player.number} · {player.role}</Text>
              <Text style={type.small}>{(player.distance / 1000).toFixed(1)} km covered</Text>
            </View>
            <LinearGradient colors={['hsl(58,95%,55%)', 'hsl(30,95%,55%)', 'hsl(0,95%,55%)']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.legend} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
              <Text style={type.small}>Less time</Text>
              <Text style={type.small}>More time</Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  chips: { gap: 8, paddingHorizontal: 20 },
  pitchWrap: { borderRadius: radius.lg, overflow: 'hidden', borderWidth: 4, borderColor: '#fff' },
  legend: { height: 10, borderRadius: 5 },
});
