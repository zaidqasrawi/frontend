// Mock data only. Players are identified by jersey number (privacy by design, per project scope).
const trend = (start, end, noise = 4) =>
  Array.from({ length: 14 }, (_, i) => {
    const t = i / 13;
    return Math.max(2, Math.min(98, start + (end - start) * t + Math.sin(i * 1.7) * noise));
  });

export const SESSION = {
  title: 'Tuesday tactical session',
  place: 'Main training pitch',
  elapsed: '38:12',
  latencyMs: 840,
  packetLoss: 0.6,
};

export const PLAYERS = [
  { id: 'p1', number: 1, role: 'Goalkeeper', x: 34, y: 96, speed: 3.1, distance: 1820, topSpeed: 19.4, sprints: 2, hiRatio: 4, accel: 14, fatigue: 'normal', score: 22, trend: trend(15, 24),
    why: 'Low movement load. Reaction bursts are consistent.', device: { id: 'ESP-01', battery: 86, sats: 9, rssi: -48, latency: 620, status: 'online' } },
  { id: 'p2', number: 4, role: 'Centre back', x: 26, y: 76, speed: 9.4, distance: 3940, topSpeed: 27.1, sprints: 6, hiRatio: 11, accel: 41, fatigue: 'normal', score: 31, trend: trend(18, 33),
    why: 'Pace and acceleration are stable against the first 15 minutes.', device: { id: 'ESP-02', battery: 74, sats: 8, rssi: -52, latency: 710, status: 'online' } },
  { id: 'p3', number: 8, role: 'Midfielder', x: 36, y: 56, speed: 12.8, distance: 5210, topSpeed: 29.8, sprints: 14, hiRatio: 19, accel: 78, fatigue: 'moderate', score: 58, trend: trend(20, 60),
    why: 'Top speed is down 9% and high-intensity running is dropping off.', device: { id: 'ESP-03', battery: 61, sats: 10, rssi: -55, latency: 840, status: 'online' } },
  { id: 'p4', number: 10, role: 'Playmaker', x: 46, y: 42, speed: 14.6, distance: 5890, topSpeed: 31.2, sprints: 19, hiRatio: 24, accel: 96, fatigue: 'high', score: 84, trend: trend(22, 86, 3),
    why: 'Sprint count fell sharply in the last 10 minutes while recovery time grew.', device: { id: 'ESP-04', battery: 38, sats: 7, rssi: -63, latency: 1120, status: 'weak' } },
  { id: 'p5', number: 7, role: 'Winger', x: 58, y: 28, speed: 16.2, distance: 6120, topSpeed: 32.6, sprints: 22, hiRatio: 27, accel: 104, fatigue: 'moderate', score: 66, trend: trend(18, 68),
    why: 'Deceleration events are rising. Watch hamstring load.', device: { id: 'ESP-05', battery: 52, sats: 9, rssi: -50, latency: 790, status: 'online' } },
  { id: 'p6', number: 9, role: 'Striker', x: 33, y: 18, speed: 11.0, distance: 4760, topSpeed: 30.4, sprints: 16, hiRatio: 21, accel: 83, fatigue: 'normal', score: 36, trend: trend(16, 38),
    why: 'Workload is balanced and speed output is consistent.', device: { id: 'ESP-06', battery: 79, sats: 11, rssi: -46, latency: 690, status: 'online' } },
];

// Deterministic heat grid (COLS x ROWS), blobs centred on a player's zone.
export const COLS = 12;
export const ROWS = 18;
export function heatGrid(player, windowKey = 'full') {
  const cx = (player.x / 68) * COLS;
  const cy = (player.y / 105) * ROWS;
  const shift = windowKey === 'recent' ? 0.55 : windowKey === 'first' ? -0.35 : 0;
  const grid = [];
  let max = 0;
  for (let r = 0; r < ROWS; r++) {
    const row = [];
    for (let c = 0; c < COLS; c++) {
      const sx = windowKey === 'recent' ? 1.6 : 2.4;
      const sy = windowKey === 'recent' ? 2.4 : 3.8;
      const d1 = (c - cx) ** 2 / (2 * sx * sx) + (r - cy) ** 2 / (2 * sy * sy);
      const d2 = (c - (cx + 3 * shift)) ** 2 / (2 * 1.6) + (r - (cy - 4 + 5 * shift)) ** 2 / (2 * 6);
      const v = Math.exp(-d1) + 0.45 * Math.exp(-d2) + 0.05 * Math.abs(Math.sin(c * 12.9 + r * 78.2));
      max = Math.max(max, v);
      row.push(v);
    }
    grid.push(row);
  }
  return grid.map((row) => row.map((v) => v / max));
}
