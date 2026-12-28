# TacticalTrack – UI

```bash
npx create-expo-app tacticaltrack --template blank   # or copy these files into an existing Expo app
npm install
npx expo install react-native-svg expo-linear-gradient react-native-screens react-native-safe-area-context
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack @expo/vector-icons
npx expo start
```

Mock data: `src/data/mock.js`. Live movement is simulated in `src/data/useLiveSquad.js`;
replace it with your SignalR subscription later and keep the same player shape.
