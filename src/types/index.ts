/**
 * Types for Elementor templates and wizard state
 */

export interface Section {
  type: string;
  index: number;
  height?: number;
  screenshot?: string; // base64 o URL
}

export interface WizardState {
  url: string;
  sections: Section[];
  model: string;
  temperature: number;
  responsive: boolean;
  animations: boolean;
  motion: boolean;
  globalColors: boolean;
  customApiKeys: Record<string, string>;
  result?: string; // JSON template
  generatedAt?: Date;
}

export interface ElementorTemplate {
  version: string;
  title: string;
  type: string;
  content: unknown[];
}
