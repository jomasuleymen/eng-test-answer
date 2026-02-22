export function calculateScore(taps: number): number {
  return Math.floor(taps / 11) * 9 + taps;
}
