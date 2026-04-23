import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import js from '@eslint/js';

const eslintConfig = defineConfig([
  {
    ignores: ['.next/**', 'out/**', 'build/**', 'dist/**', 'node_modules/**'],
  },
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'react/react-in-jsx-scope': 'off',
      '@next/next/no-html-link-for-pages': 'off',
    },
  },
]);

export default eslintConfig;
