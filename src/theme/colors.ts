export const colors = {
  background: '#0F1A2E',
  accent: '#22C55E',
  textPrimary: '#FFFFFF',
  textSecondary: '#94A3B8',
  card: '#1E293B',
};

interface DeporteTheme {
  color: string;
  emoji: string;
}

const deporteMap: Record<string, DeporteTheme> = {
  'fútbol': { color: '#166534', emoji: '⚽' },
  'futbol': { color: '#166534', emoji: '⚽' },
  'pádel': { color: '#CA8A04', emoji: '🎾' },
  'padel': { color: '#CA8A04', emoji: '🎾' },
  'tenis': { color: '#EA580C', emoji: '🎾' },
  'básquetbol': { color: '#DC2626', emoji: '🏀' },
  'basquetbol': { color: '#DC2626', emoji: '🏀' },
  'basketball': { color: '#DC2626', emoji: '🏀' },
  'voleibol': { color: '#2563EB', emoji: '🏐' },
  'volleyball': { color: '#2563EB', emoji: '🏐' },
  'fútbol sala': { color: '#7C3AED', emoji: '⚽' },
  'futbol sala': { color: '#7C3AED', emoji: '⚽' },
};

export function getDeporteTheme(deporteName: string): DeporteTheme {
  const key = deporteName.toLowerCase();
  for (const [k, v] of Object.entries(deporteMap)) {
    if (key.includes(k)) return v;
  }
  return { color: '#475569', emoji: '🏟️' };
}
