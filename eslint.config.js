import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['dist/', '.astro/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  // TypeScript ya detecta los nombres sin definir.
  { files: ['**/*.{ts,astro}'], rules: { 'no-undef': 'off' } },
);
