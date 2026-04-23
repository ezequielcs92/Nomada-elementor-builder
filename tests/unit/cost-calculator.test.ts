import { describe, it, expect } from 'vitest';
import { calculateCost, formatCost } from '@/lib/cost-calculator';

describe('cost-calculator', () => {
  it('should calculate cost for valid model', () => {
    const cost = calculateCost(1000, 2000, 'claude-haiku-4.5');
    expect(cost).toBeGreaterThan(0);
  });

  it('should throw error for unknown model', () => {
    expect(() => calculateCost(1000, 2000, 'unknown-model')).toThrow();
  });

  it('should format cost correctly', () => {
    expect(formatCost(0.000123)).toBe('$0.0001');
    expect(formatCost(1.5)).toBe('$1.5000');
    expect(formatCost(0.00000001)).toBe('$0.0000');
  });
});
