import { describe, it, expect } from 'vitest';
import { validateElementorTemplate } from '@/lib/elementor-validator';

describe('elementor-validator', () => {
  it('should validate a correct template', () => {
    const template = {
      version: '0.4',
      title: 'Test',
      type: 'page',
      content: [],
    };
    const result = validateElementorTemplate(template);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should reject null template', () => {
    const result = validateElementorTemplate(null);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it('should warn about missing version', () => {
    const template = {
      type: 'page',
      content: [],
    };
    const result = validateElementorTemplate(template);
    expect(result.warnings.length).toBeGreaterThan(0);
  });
});
