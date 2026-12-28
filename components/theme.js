export const colors = {
  bg: '#F2F4F1',
  surface: '#FFFFFF',
  ink: '#0E1B26',
  inkSoft: '#4B5B68',
  muted: '#8A97A1',
  line: '#E3E8E4',
  accent: '#2C6BFF',
  accentSoft: '#E8EFFF',
  pitch: '#2B7551',
  pitchAlt: '#276D4C',
  chalk: 'rgba(255,255,255,0.85)',
  navy2: '#183548',
};

export const fatigue = {
  normal: { key: 'normal', label: 'Normal', color: '#1FA971', soft: '#E2F6EC' },
  moderate: { key: 'moderate', label: 'Moderate fatigue', color: '#E89A0C', soft: '#FDF0D5' },
  high: { key: 'high', label: 'High fatigue', color: '#E5484D', soft: '#FCE6E7' },
};

export const radius = { sm: 10, md: 16, lg: 22, pill: 999 };

export const shadow = {
  shadowColor: '#0E1B26',
  shadowOpacity: 0.07,
  shadowRadius: 18,
  shadowOffset: { width: 0, height: 8 },
  elevation: 3,
};

export const type = {
  h1: { fontSize: 28, fontWeight: '800', letterSpacing: -0.6, color: colors.ink },
  h2: { fontSize: 18, fontWeight: '700', letterSpacing: -0.2, color: colors.ink },
  body: { fontSize: 14, color: colors.inkSoft, lineHeight: 20 },
  small: { fontSize: 12, color: colors.muted },
  num: { fontVariant: ['tabular-nums'], fontWeight: '800', color: colors.ink },
};
