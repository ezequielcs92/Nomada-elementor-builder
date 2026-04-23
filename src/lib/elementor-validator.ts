/**
 * Validator para templates de Elementor Pro
 */

export interface ValidationResult {
  valid: boolean;
  warnings: string[];
  errors: string[];
}

export function validateElementorTemplate(template: unknown): ValidationResult {
  const warnings: string[] = [];
  const errors: string[] = [];

  if (!template) {
    errors.push('Template is empty');
    return { valid: false, warnings, errors };
  }

  if (typeof template !== 'object') {
    errors.push('Template must be a JSON object');
    return { valid: false, warnings, errors };
  }

  const obj = template as Record<string, unknown>;

  // Check required fields
  if (!obj.version) {
    warnings.push('Missing "version" field');
  }

  if (obj.version !== '0.4') {
    warnings.push(`Expected version "0.4", got "${obj.version}"`);
  }

  if (obj.type !== 'page') {
    warnings.push(`Expected type "page", got "${obj.type}"`);
  }

  if (!Array.isArray(obj.content)) {
    errors.push('Field "content" must be an array');
  }

  // Check for hardcoded colors when globals should be used
  const templateStr = JSON.stringify(template);
  if (templateStr.includes('#') && !templateStr.includes('__globals__')) {
    warnings.push(
      'Template contains hardcoded hex colors. Consider using __globals__ for consistency.'
    );
  }

  return {
    valid: errors.length === 0,
    warnings,
    errors,
  };
}
