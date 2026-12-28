const STAGGER_STEP_SECONDS = 0.04;
const MAX_STAGGER_SECONDS = 0.2;

// Capped so the last card of a long list never keeps the visitor waiting.
export function getStaggerDelay(index: number): number {
  return Math.min(index * STAGGER_STEP_SECONDS, MAX_STAGGER_SECONDS);
}
