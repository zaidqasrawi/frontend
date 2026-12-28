import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Circle, G, Text as SvgText } from 'react-native-svg';
import { useRouter } from 'expo-router';

import { colors, fatigue, radius, type } from './theme';
import { SESSION } from './mock';
import useLiveSquad from './useLiveSquad';
import Pitch from './Pitch';
import { Card, FatigueBadge, NumberBadge, ScreenHeader } from './ui';

export default function LiveScreen() {
  const router = useRouter();
  const players = useLiveSquad();
  const [selectedId, setSelectedId] = useState('p4');
  const { width } = useWindowDimensions();
  const pitchW = Math.max(width - 40, 1);
  const selected = players.find((p) => p.id === selectedId);

  const totals = useMemo(() => {
    const avg = players.reduce((s, p) => s + p.speed, 0) / players.length;
    const dist = players.reduce((s, p) => s + p.distance, 0) / 1000;
    return { avg: avg.toFixed(1), dist: dist.toFixed(1), alerts: players.filter((p) => p.fatigue === 'high').length };
  }, [players]);

  const watch = [...players].sort((a, b) => b.score - a.score).slice(0, 4);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Live session"
          subtitle={`${SESSION.title} · ${SESSION.place}`}
          right={
            <View style={s.livePill}>
              <View style={s.liveDot} />
              <Text style={s.liveText}>{SESSION.elapsed}</Text>
            </View>
          }
        />

        <View style={{ paddingHorizontal: 20 }}>
          <LinearGradient colors={[colors.ink, colors.navy2]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.hero}>
            <Metric label="Avg speed" value={totals.avg} unit="km/h" />
            <View style={s.divider} />
            <Metric label="Team distance" value={totals.dist} unit="km" />
            <View style={s.divider} />
            <Metric label="High fatigue" value={totals.alerts} unit={totals.alerts === 1 ? 'player' : 'players'} warn={totals.alerts > 0} />
          </LinearGradient>

          <View style={s.pitchWrap}>
            <Pitch width={pitchW}>
              {players.map((p) => {
                const f = fatigue[p.fatigue];
                const isSel = p.id === selectedId;
                return (
                  <G key={p.id} onPress={() => setSelectedId(p.id)}>
                    {p.fatigue === 'high' && <Circle cx={p.x} cy={p.y} r={6.4} fill={f.color} opacity={0.28} />}
                    {isSel && <Circle cx={p.x} cy={p.y} r={5.8} fill="none" stroke="#fff" strokeWidth={0.5} strokeDasharray="1.2 1" />}
                    <Circle cx={p.x} cy={p.y} r={3.7} fill="#fff" stroke={f.color} strokeWidth={1.1} />
                    <SvgText x={p.x} y={p.y + 1.2} fontSize={3.4} fontWeight="bold" fill={colors.ink} textAnchor="middle">
                      {p.number}
                    </SvgText>
                  </G>
                );
              })}
            </Pitch>
          </View>

          {selected && (
            <Card style={s.selected}>
              <NumberBadge number={selected.number} level={selected.fatigue} />
              <View style={{ flex: 1, gap: 6 }}>
                <Text style={type.h2}>{selected.role}</Text>
                <FatigueBadge level={selected.fatigue} />
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[type.num, { fontSize: 22 }]}>{selected.speed.toFixed(1)}</Text>
                <Text style={type.small}>km/h now</Text>
              </View>
              <Pressable onPress={() => router.push(`/player/${selected.id}`)} style={s.goBtn}>
                <Ionicons name="chevron-forward" size={20} color="#fff" />
              </Pressable>
            </Card>
          )}

          <Text style={[type.h2, { marginTop: 28, marginBottom: 12 }]}>Fatigue watch</Text>
          <View style={{ gap: 10 }}>
            {watch.map((p) => (
              <Pressable key={p.id} onPress={() => router.push(`/player/${p.id}`)}>
                <Card style={s.row}>
                  <NumberBadge number={p.number} level={p.fatigue} size={40} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontWeight: '700', color: colors.ink }}>{p.role}</Text>
                    <Text style={type.small}>{(p.distance / 1000).toFixed(1)} km · {p.sprints} sprints</Text>
                  </View>
                  <FatigueBadge level={p.fatigue} compact />
                </Card>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const Metric = ({ label, value, unit, warn }) => (
  <View style={{ flex: 1 }}>
    <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: '600' }}>{label}</Text>
    <Text style={{ color: warn ? '#FF8A8E' : '#fff', fontSize: 26, fontWeight: '800', marginTop: 4, fontVariant: ['tabular-nums'] }}>{value}</Text>
    <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>{unit}</Text>
  </View>
);

const s = StyleSheet.create({
  livePill: { flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: '#FCE6E7', paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.pill },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: fatigue.high.color },
  liveText: { color: fatigue.high.color, fontWeight: '800', fontSize: 13, fontVariant: ['tabular-nums'] },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.lg, padding: 18 },
  divider: { width: 1, height: 38, backgroundColor: 'rgba(255,255,255,0.14)', marginHorizontal: 14 },
  pitchWrap: { marginTop: 16, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 4, borderColor: '#fff' },
  selected: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 },
  goBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
});
