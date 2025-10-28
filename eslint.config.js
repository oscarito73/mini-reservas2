import { defineConfig } from 'eslint.config.js'
import next from '@next/eslint-plugin-next'

export default defineConfig([
  {
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],
    plugins: {
      '@next/next': next
    },
    rules: {
      ...next.configs.recommended.rules,
      '@next/next/no-img-element': 'off',
      'react/no-unescaped-entities': 'off',
      '@next/next/no-page-custom-font': 'off'
    }
  }
])