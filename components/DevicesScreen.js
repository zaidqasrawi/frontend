import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, IconRow, ScreenHeader, Stat } from './ui';
import { PLAYERS, SESSION } from './mock';
import { colors, fatigue, radius, type } from './theme';

const STATUS = {
  online: { label: 'Online', color: fatigue.normal.color },
  weak: { label: 'Weak signal', color: fatigue.moderate.color },
  offline: { label: 'Offline', color: fatigue.high.color },
};

export default function DevicesScreen() {
  const [simulate, setSimulate] = useState(true);
  const online = PLAYERS.filter((p) => p.device.status !== 'offline').length;

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScreenHeader title="Devices" subtitle="Wearable sensors and connection health" />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32, gap: 12 }} showsVerticalScrollIndicator={false}>
        <View style={s.grid}>
          <Stat label="Connected" value={`${online}/${PLAYERS.length}`} />
          <Stat label="Latency" value={(SESSION.latencyMs / 1000).toFixed(1)} unit="s" />
          <Stat label="Data loss" value={SESSION.packetLoss} unit="%" />
          <Stat label="Broker" value="Local" />
        </View>

        {PLAYERS.map((p) => {
          const st = STATUS[p.device.status];
          const low = p.device.battery < 40;
          return (
            <Card key={p.id}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={s.icon}>
                  <Ionicons name="hardware-chip" size={20} color={colors.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: colors.ink }}>{p.device.id} · Player #{p.number}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 }}>
                    <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: st.color }} />
                    <Text style={{ fontSize: 12, fontWeight: '600', color: st.color }}>{st.label}</Text>
                  </View>
                </View>
                <Text style={[type.num, { fontSize: 16, color: low ? fatigue.high.color : colors.ink }]}>{p.device.battery}%</Text>
              </View>
              <View style={s.bar}>
                <View style={{ width: `${p.device.battery}%`, height: '100%', borderRadius: 3, backgroundColor: low ? fatigue.high.color : fatigue.normal.color }} />
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <IconRow icon="navigate-outline" text={`GPS · ${p.device.sats} sats`} />
                <IconRow icon="wifi-outline" text={`${p.device.rssi} dBm`} />
                <IconRow icon="speedometer-outline" text={`${p.device.latency} ms`} />
              </View>
            </Card>
          );
        })}

        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={type.h2}>Simulated players</Text>
            <Text style={[type.small, { marginTop: 3 }]}>Adds 16 virtual players to test load beyond the physical units.</Text>
          </View>
          <Switch value={simulate} onValueChange={setSimulate} trackColor={{ true: colors.ink }} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  icon: { width: 42, height: 42, borderRadius: radius.md, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  bar: { height: 6, borderRadius: 3, backgroundColor: colors.bg, marginVertical: 14 },
});
