import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { pluginTypeCheck } from '@rsbuild/plugin-type-check';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact({ reactCompiler: true }), pluginTailwindcss(), pluginTypeCheck()],
  html: {
    template: './src/index.html',
  },
  output: {
    polyfill: 'usage',
  },
});
