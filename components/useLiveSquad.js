import { useEffect, useState } from 'react';
import { PLAYERS } from './mock';

// Simulates the SignalR stream: nudges positions about once a second.
export default function useLiveSquad() {
  const [players, setPlayers] = useState(PLAYERS);
  useEffect(() => {
    const id = setInterval(() => {
      setPlayers((prev) =>
        prev.map((p) => ({
          ...p,
          x: Math.max(4, Math.min(64, p.x + (Math.random() - 0.5) * 2.2)),
          y: Math.max(4, Math.min(101, p.y + (Math.random() - 0.5) * 2.6)),
        }))
      );
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return players;
}
