import { getStaggerDelay } from './stagger-delay';

describe('getStaggerDelay', () => {
  it('starts the first item immediately', () => {
    expect(getStaggerDelay(0)).toBe(0);
  });

  it('delays each item a little more than the previous one', () => {
    expect(getStaggerDelay(2)).toBeGreaterThan(getStaggerDelay(1));
  });

  it('caps the delay for long lists', () => {
    expect(getStaggerDelay(100)).toBe(0.2);
  });
});
