/**
 * Cost calculator para IA models
 * Precios de: Claude, GPT-4, Gemini, Moonshot
 */

export interface ModelPricing {
  name: string;
  inputPrice: number; // USD por 1M tokens
  outputPrice: number; // USD por 1M tokens
}

export const MODEL_PRICES: Record<string, ModelPricing> = {
  'claude-haiku-4.5': {
    name: 'Claude Haiku 4.5',
    inputPrice: 0.8,
    outputPrice: 4.0,
  },
  'claude-opus-4.1': {
    name: 'Claude Opus 4.1',
    inputPrice: 15.0,
    outputPrice: 75.0,
  },
  'gpt-4o': {
    name: 'GPT-4o',
    inputPrice: 5.0,
    outputPrice: 15.0,
  },
  'gpt-4o-mini': {
    name: 'GPT-4o Mini',
    inputPrice: 0.15,
    outputPrice: 0.6,
  },
  'gemini-2.0-flash': {
    name: 'Gemini 2.0 Flash',
    inputPrice: 0.075,
    outputPrice: 0.3,
  },
  'gemini-1.5-pro': {
    name: 'Gemini 1.5 Pro',
    inputPrice: 1.25,
    outputPrice: 5.0,
  },
  'moonshot-v1-8k': {
    name: 'Moonshot V1 8K',
    inputPrice: 0.0006,
    outputPrice: 0.0018,
  },
  'moonshot-v1-128k': {
    name: 'Moonshot V1 128K',
    inputPrice: 0.0012,
    outputPrice: 0.0036,
  },
};

export function calculateCost(inputTokens: number, outputTokens: number, model: string): number {
  const pricing = MODEL_PRICES[model];
  if (!pricing) {
    throw new Error(`Model not found: ${model}`);
  }

  const inputCost = (inputTokens / 1_000_000) * pricing.inputPrice;
  const outputCost = (outputTokens / 1_000_000) * pricing.outputPrice;
  return inputCost + outputCost;
}

export function formatCost(cost: number): string {
  if (cost < 0.0001) {
    return '$0.0000';
  }
  return `$${cost.toFixed(4)}`;
}

export function estimateInputTokens(sectionCount: number, _imageSize: number): number {
  // Rough estimate: ~1000 tokens per small image + prompt overhead
  const imageTokens = sectionCount * 1000;
  const promptOverhead = 500;
  return imageTokens + promptOverhead;
}

export function estimateOutputTokens(): number {
  // Typical Elementor JSON output
  return 3000;
}
