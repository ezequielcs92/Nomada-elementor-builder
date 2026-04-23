import { describe, it, expect } from 'vitest';
import { buildElementorPrompt, buildRefinePrompt } from '@/lib/prompts';

describe('prompts', () => {
  it('should build elementor prompt with sections', () => {
    const prompt = buildElementorPrompt({
      sections: [{ type: 'hero', index: 0 }],
      url: 'https://example.com',
      colors: 'blue, white',
      fonts: 'Geist',
      notes: 'test',
      responsive: true,
      animations: false,
      motion: false,
      globalColors: true,
      totalHeight: 800,
    });

    expect(prompt).toContain('Sección 1: hero');
    expect(prompt).toContain('https://example.com');
  });

  it('should build refine prompt', () => {
    const prompt = buildRefinePrompt({
      sectionIndex: 0,
      sectionType: 'hero',
      feedback: 'Make it bigger',
      currentTemplate: '{}',
    });

    expect(prompt).toContain('sección 1');
    expect(prompt).toContain('Make it bigger');
  });
});
