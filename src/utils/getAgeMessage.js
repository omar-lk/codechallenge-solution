export function getAgeMessage(age) {
  if (!age) return null;
  const n = parseInt(age);
  if (isNaN(n)) return null;
  if (n < 13) return { text: '🧒 Child', color: '#6366f1' };
  if (n < 18) return { text: '🧑 Teenager', color: '#f59e0b' };
  if (n < 65) return { text: '🧑‍💼 Adult', color: '#10b981' };
  return { text: '👴 Senior', color: '#8b5cf6' };
}
