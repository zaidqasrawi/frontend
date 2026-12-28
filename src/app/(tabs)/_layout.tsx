import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import { colors } from '../../../components/theme';

type TabName = 'index' | 'squad' | 'heatmap' | 'devices';

const icons: Record<TabName, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
  index: ['radio-button-on', 'radio-button-off'],
  squad: ['people', 'people-outline'],
  heatmap: ['flame', 'flame-outline'],
  devices: ['hardware-chip', 'hardware-chip-outline'],
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.ink,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginBottom: 4 },
        tabBarStyle: {
          height: 68,
          paddingTop: 8,
          backgroundColor: colors.surface,
          borderTopWidth: 0,
          shadowColor: '#0E1B26',
          shadowOpacity: 0.08,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: -4 },
          elevation: 12,
        },
        tabBarIcon: ({ focused, color }) => {
          const routeIcons = icons[route.name as TabName];
          const iconColor = typeof color === 'string' ? color : colors.ink;
          return (
            <Ionicons
              name={routeIcons[focused ? 0 : 1]}
              size={22}
              color={iconColor}
            />
          );
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Live' }} />
      <Tabs.Screen name="squad" options={{ title: 'Squad' }} />
      <Tabs.Screen name="heatmap" options={{ title: 'Heatmap' }} />
      <Tabs.Screen name="devices" options={{ title: 'Devices' }} />
    </Tabs>
  );
}
