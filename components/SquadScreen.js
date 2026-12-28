import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors, fatigue, type } from './theme';
import { PLAYERS } from './mock';
import { Card, Chip, FatigueBadge, FatigueMeter, NumberBadge, ScreenHeader } from './ui';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'normal', label: 'Normal', dot: fatigue.normal.color },
  { key: 'moderate', label: 'Moderate', dot: fatigue.moderate.color },
  { key: 'high', label: 'High', dot: fatigue.high.color },
];

export default function SquadScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState('all');
  const data = PLAYERS.filter((p) => filter === 'all' || p.fatigue === filter);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScreenHeader title="Squad" subtitle={`${PLAYERS.length} players tracked`} />
      <View style={s.filters}>
        {FILTERS.map((f) => (
          <Chip key={f.key} label={f.label} dot={f.dot} active={filter === f.key} onPress={() => setFilter(f.key)} />
        ))}
      </View>
      <FlatList
        data={data}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ padding: 20, gap: 12, paddingBottom: 32 }}
        ListEmptyComponent={<Text style={[type.body, { textAlign: 'center', marginTop: 40 }]}>No players in this state right now.</Text>}
        renderItem={({ item: p }) => (
          <Pressable onPress={() => router.push(`/player/${p.id}`)}>
            <Card>
              <View style={s.top}>
                <NumberBadge number={p.number} level={p.fatigue} />
                <View style={{ flex: 1 }}>
                  <Text style={type.h2}>{p.role}</Text>
                  <Text style={type.small}>Device {p.device.id}</Text>
                </View>
                <FatigueBadge level={p.fatigue} compact />
              </View>
              <View style={s.stats}>
                <Mini label="Speed" value={p.speed.toFixed(1)} unit="km/h" />
                <Mini label="Distance" value={(p.distance / 1000).toFixed(1)} unit="km" />
                <Mini label="High intensity" value={p.hiRatio} unit="%" />
              </View>
              <FatigueMeter score={p.score} />
            </Card>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const Mini = ({ label, value, unit }) => (
  <View style={{ flex: 1 }}>
    <Text style={type.small}>{label}</Text>
    <Text style={[type.num, { fontSize: 18, marginTop: 2 }]}>
      {value} <Text style={{ fontSize: 11, color: colors.muted, fontWeight: '600' }}>{unit}</Text>
    </Text>
  </View>
);

const s = StyleSheet.create({
  filters: { flexDirection: 'row', gap: 8, paddingHorizontal: 20 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stats: { flexDirection: 'row', marginVertical: 16 },
});
