# TacticalTrack

TacticalTrack is an Expo / React Native app for viewing a mock live training session, squad fatigue, player heatmaps, and wearable device status.

## Run the web app

From the repository root, install dependencies and start Expo for web:

```bash
npm install
npm run web
```

Open the URL printed by Expo. Press **Ctrl+C** in the terminal to stop the development server.

Use `npm start` for the Expo dev server, or `npm run android` / `npm run ios` for a native target.

Player and session data are mocked in `components/mock.js`; live movement is simulated in `components/useLiveSquad.js`.
